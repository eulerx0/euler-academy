#!/usr/bin/env node
/**
 * Euler Academy — Static & Browser Integrity Auditor
 * Usage:
 *   node tools/audit.js            # Fast static + sandbox validation
 *   node tools/audit.js --browser  # Full headless Chromium + KaTeX + layout verification
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const http = require('http');

const HUB_DIR = path.resolve(__dirname, '..');

const FORBIDDEN_INTERNAL_TERMS = [
  'طوبة فوق طوبة',
  'الوكيل المستقل',
  'الدورة القادمة',
  'hustle_engine',
  'AUTONOMOUS EVOLUTION',
  'Sprint Build',
  'Cycle #',
  'roadmap',
  'subagent'
];

function walkJsFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['.git', 'node_modules', 'tools', 'vendor', 'dist', '.github'].includes(entry.name)) continue;
      results.push(...walkJsFiles(full));
    } else if (entry.isFile() && entry.name.endsWith('.js')) {
      results.push(full);
    }
  }
  return results;
}

function checkTextIntegrity(label, text, errors) {
  if (typeof text !== 'string') return;

  // 1. Control chars (often from unescaped \f, \b, \v inside template literals)
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    if ((code < 32 && code !== 9 && code !== 10 && code !== 13)) {
      errors.push(`${label}: ASCII control char 0x${code.toString(16)} near ${JSON.stringify(text.slice(Math.max(0, i - 20), i + 20))}`);
      break;
    }
  }

  // 2. Balanced $$ and $
  const doubleCount = (text.match(/\$\$/g) || []).length;
  const singleCount = (text.replace(/\$\$/g, '').match(/\$/g) || []).length;
  if (doubleCount % 2 !== 0) errors.push(`${label}: unbalanced $$ count (${doubleCount})`);
  if (singleCount % 2 !== 0) errors.push(`${label}: unbalanced $ count (${singleCount})`);

  // 3. Common unescaped LaTeX & zero Arabic chars inside math segments
  const mathSegments = [];
  let scanIdx = 0;
  const cleanedText = text.replace(/\\\$/g, '__ESC_DOLLAR__');
  while (scanIdx < cleanedText.length) {
    if (cleanedText.slice(scanIdx, scanIdx + 2) === '$$') {
      const end = cleanedText.indexOf('$$', scanIdx + 2);
      if (end !== -1) {
        mathSegments.push(cleanedText.slice(scanIdx, end + 2));
        scanIdx = end + 2;
        continue;
      }
    } else if (cleanedText[scanIdx] === '$' && cleanedText[scanIdx + 1] !== '{') {
      const end = cleanedText.indexOf('$', scanIdx + 1);
      if (end !== -1 && !cleanedText.slice(scanIdx, end).includes('\n')) {
        mathSegments.push(cleanedText.slice(scanIdx, end + 1));
        scanIdx = end + 1;
        continue;
      }
    }
    scanIdx += 1;
  }
  const missingSlashRe = /(^|[^\\a-zA-Z])(frac\{|sqrt[\[{]|infty\b|mathbb\{|forall\b|implies\b|iff\b|times\b|vec\{|text\{)/;
  for (const seg of mathSegments) {
    const m = seg.match(missingSlashRe);
    if (m) {
      errors.push(`${label}: suspect missing backslash "${m[2]}" in ${JSON.stringify(seg.slice(0, 80))}`);
    }
    if (/[\u0600-\u06FF]/.test(seg)) {
      errors.push(`${label}: Arabic character found inside math delimiters: ${JSON.stringify(seg.slice(0, 80))}`);
    }
    if (seg.includes('\t')) {
      errors.push(`${label}: literal TAB char (single-backslash \\t escape like \\text/\\times/\\to) inside math delimiters: ${JSON.stringify(seg.slice(0, 80))}`);
    }
    if (/\\mathrm\{\\mathrm\{|\\text\{\\text\{/.test(seg)) {
      errors.push(`${label}: nested \\mathrm/\\text macro inside math delimiters: ${JSON.stringify(seg.slice(0, 80))}`);
    }
    if (/\s+in\s+/.test(seg)) {
      errors.push(`${label}: suspect unescaped "in" (use \\in) inside math delimiters: ${JSON.stringify(seg.slice(0, 80))}`);
    }
  }
  for (const svgMathMatch of text.matchAll(/data-svg-math="([^"]+)"/g)) {
    const expr = svgMathMatch[1];
    if (/\\mathrm\{\\mathrm\{|\\text\{\\text\{/.test(expr)) {
      errors.push(`${label}: nested \\mathrm/\\text macro in data-svg-math: ${JSON.stringify(expr.slice(0, 80))}`);
    }
    if (/\s+in\s+/.test(expr)) {
      errors.push(`${label}: suspect unescaped "in" (use \\in) in data-svg-math: ${JSON.stringify(expr.slice(0, 80))}`);
    }
  }

  // 4. Forbidden internal terms
  for (const term of FORBIDDEN_INTERNAL_TERMS) {
    if (text.includes(term)) {
      errors.push(`${label}: forbidden internal term "${term}" found in public content`);
    }
  }

  // 5. Standardized collapsible solutions (never raw classList.toggle)
  if (/classList\.toggle\(\s*['"]hidden['"]\s*\)/.test(text)) {
    errors.push(`${label}: raw classList.toggle('hidden') detected; use window.EulerAcademy.toggleCollapsible('<id>-solution', this) or <details>`);
  }
  const tcRegex = /toggleCollapsible\(\s*['"]([^'"]+)['"]/g;
  let tcMatch;
  while ((tcMatch = tcRegex.exec(text)) !== null) {
    const targetId = tcMatch[1];
    if (!/(?:-solution|-master-solution)$/.test(targetId) && !text.includes(`id="${targetId}" data-solution-panel`) && !text.includes(`id='${targetId}' data-solution-panel`)) {
      errors.push(`${label}: toggleCollapsible('${targetId}') target ID must end with '-solution' or '-master-solution' (or include data-solution-panel) so #btnToggleAllSolutions controls it`);
    }
  }
  if (!label.startsWith('data/')) {
    const svgMatches = text.match(/<svg\b[^>]*>/g) || [];
    for (const tag of svgMatches) {
      if (!/direction/i.test(tag)) {
        errors.push(`${label}: inline <svg> missing explicit direction="ltr" attribute (RTL safety): ${tag.slice(0, 75)}`);
      }
    }
    const toggleBtnMatches = text.match(/<button\b[^>]*toggleCollapsible[^>]*>/gs) || [];
    for (const btnTag of toggleBtnMatches) {
      if (!/aria-expanded\s*=\s*["']false["']/.test(btnTag)) {
        errors.push(`${label}: collapsible <button> missing aria-expanded="false"`);
      }
    }
  }
}

function runStaticAudit() {
  const errors = [];

  // Verify index.html & styles.css
  const indexHtml = fs.readFileSync(path.join(HUB_DIR, 'index.html'), 'utf8');
  const stylesCss = fs.readFileSync(path.join(HUB_DIR, 'css', 'styles.css'), 'utf8');
  for (const term of FORBIDDEN_INTERNAL_TERMS) {
    if (indexHtml.includes(term)) errors.push(`index.html: forbidden internal term "${term}"`);
    if (stylesCss.includes(term)) errors.push(`css/styles.css: forbidden internal term "${term}"`);
  }

  const jsFiles = walkJsFiles(HUB_DIR);
  for (const file of jsFiles) {
    const rel = path.relative(HUB_DIR, file);
    const code = fs.readFileSync(file, 'utf8');
    if (code.includes('$' + '${')) {
      errors.push(`${rel}: accidental adjacent dollar-template delimiters ($ + {) detected`);
    }
    for (const term of FORBIDDEN_INTERNAL_TERMS) {
      if (code.includes(term)) errors.push(`${rel}: forbidden internal term "${term}" detected`);
    }
    if (code.includes('glass-panel')) {
      errors.push(`${rel}: undefined CSS class "glass-panel" detected (use "glass")`);
    }
    if (rel.startsWith('modules/') && !rel.endsWith('lexique.js') && !rel.endsWith('exam.js')) {
      if (/rounded-2xl p-[56]">/.test(code)) {
        errors.push(`${rel}: unresponsive outer card padding (use responsive p-3.5 sm:p-6 for mobile clarity)`);
      }
    }
    try {
      new vm.Script(code, { filename: rel });
    } catch (err) {
      errors.push(`Syntax error in ${rel}: ${err.message}`);
    }
  }

  // Load core + subject data in sandbox
  const sandbox = {
    window: null,
    document: { addEventListener: () => {} },
    console,
    setTimeout,
    clearTimeout,
    Math
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);

  const bootFiles = [
    'js/core.js',
    'js/canvasUtils.js',
    'data/math.js',
    'data/physics.js',
    'data/chemistry.js'
  ];
  for (const f of bootFiles) {
    const full = path.join(HUB_DIR, f);
    if (!fs.existsSync(full)) {
      errors.push(`Missing core/data file: ${f}`);
      continue;
    }
    vm.runInContext(fs.readFileSync(full, 'utf8'), sandbox, { filename: f });
  }

  const api = sandbox.EulerAcademy;
  const curriculum = api.curriculum;
  const expectedSubjects = ['math', 'physics', 'chemistry'];
  for (const s of expectedSubjects) {
    if (!curriculum[s]) errors.push(`Missing subject "${s}"`);
  }

  const seenLessonIds = new Set();
  const seenAxisIds = new Set();
  let totalLessons = 0;
  let completedAxes = 0;

  for (const [subjKey, subj] of Object.entries(curriculum)) {
    for (const lesson of subj.lessons || []) {
      totalLessons += 1;
      if (seenLessonIds.has(lesson.id)) errors.push(`Duplicate lesson ID: ${lesson.id}`);
      seenLessonIds.add(lesson.id);

      checkTextIntegrity(`data/${subjKey}.js:${lesson.id}`, JSON.stringify(lesson), errors);

      const baseDir = path.join(HUB_DIR, 'modules', subjKey, lesson.id);

      if (lesson.hasLexique) {
        const lexFile = path.join(baseDir, 'lexique.js');
        if (!fs.existsSync(lexFile)) {
          errors.push(`Missing lexique file for ${lesson.id}: ${path.relative(HUB_DIR, lexFile)}`);
        } else {
          vm.runInContext(fs.readFileSync(lexFile, 'utf8'), sandbox, { filename: lexFile });
          const lex = api.getLexique(lesson.id);
          if (!lex || lex.length === 0) {
            errors.push(`Lexique not registered for ${lesson.id}`);
          } else {
            for (const item of lex) {
              if (!item || !item.ar || !item.fr) errors.push(`${lesson.id}/lexique.js: empty ar/fr field`);
              if (String(item?.ar || '').includes('$') || String(item?.fr || '').includes('$')) {
                errors.push(`${lesson.id}/lexique.js: raw $ delimiter found in "${item.ar}"`);
              }
            }
            checkTextIntegrity(`${lesson.id}/lexique.js`, JSON.stringify(lex), errors);
          }
        }
      }

      if (lesson.hasExam) {
        const examFile = path.join(baseDir, 'exam.js');
        if (!fs.existsSync(examFile)) {
          errors.push(`Missing exam file for ${lesson.id}: ${path.relative(HUB_DIR, examFile)}`);
        } else {
          vm.runInContext(fs.readFileSync(examFile, 'utf8'), sandbox, { filename: examFile });
          const examHtml = api.getExamContent(lesson.id);
          if (!examHtml) {
            errors.push(`Exam not registered for ${lesson.id}`);
          } else {
            if (!examHtml.includes('id="masterExam"') && !examHtml.includes("id='masterExam'")) {
              errors.push(`${lesson.id}/exam.js: missing id="masterExam" anchor for #lessonQuickNavBar`);
            }
            if (!examHtml.includes('scroll-mt-28')) {
              errors.push(`${lesson.id}/exam.js: missing scroll-mt-28 on masterExam container`);
            }
            checkTextIntegrity(`${lesson.id}/exam.js`, examHtml, errors);
          }
        }
      }

      if (lesson.simulator && lesson.simulator.script) {
        const simPath = path.join(HUB_DIR, lesson.simulator.script);
        if (!fs.existsSync(simPath)) {
          errors.push(`Missing simulator script for ${lesson.id}: ${lesson.simulator.script}`);
        } else {
          const simSrc = fs.readFileSync(simPath, 'utf8');
          vm.runInContext(simSrc, sandbox, { filename: lesson.simulator.script });
          const simObj = api.getSimulator(lesson.id);
          if (!simObj || typeof simObj.mount !== 'function') {
            errors.push(`Simulator failed to register mount() for ${lesson.id}`);
          }
          for (const term of FORBIDDEN_INTERNAL_TERMS) {
            if (simSrc.includes(term)) errors.push(`${lesson.simulator.script}: forbidden internal term "${term}"`);
          }
          if (simSrc.includes('requestAnimationFrame') && !simSrc.includes('isConnected')) {
            errors.push(`${lesson.simulator.script}: animating simulator missing canvas.isConnected lifecycle guard`);
          }
        }
      }

      let lessonCompletedAxes = 0;
      for (const ax of lesson.axes || []) {
        if (!ax.id) {
          errors.push(`Axis missing id in ${lesson.id}`);
          continue;
        }
        if (seenAxisIds.has(ax.id)) errors.push(`Duplicate axis ID: ${ax.id}`);
        seenAxisIds.add(ax.id);

        if (ax.status === 'completed') {
          completedAxes += 1;
          lessonCompletedAxes += 1;
          const axFile = ax.module
            ? path.join(HUB_DIR, ax.module)
            : path.join(baseDir, `${ax.id}.js`);
          if (!fs.existsSync(axFile)) {
            errors.push(`Completed axis ${ax.id} missing module file: ${path.relative(HUB_DIR, axFile)}`);
          } else {
            vm.runInContext(fs.readFileSync(axFile, 'utf8'), sandbox, { filename: axFile });
            const html = api.getAxisContent(lesson.id, ax.id);
            if (!html || !html.trim()) {
              errors.push(`Axis module did not register contentHtml for (${lesson.id}, ${ax.id})`);
            } else {
              checkTextIntegrity(`${lesson.id}/${ax.id}.js`, html, errors);
            }
          }
        }
      }

      if (lessonCompletedAxes > 0 && lesson.status !== 'active') {
        errors.push(`Lesson ${lesson.id} has ${lessonCompletedAxes} completed axes but status="${lesson.status}" (expected "active")`);
      }
    }
  }

  return {
    totalLessons,
    totalAxes: seenAxisIds.size,
    completedAxes,
    jsFilesChecked: jsFiles.length,
    errors
  };
}

function startStaticServer(rootDir) {
  const mime = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png'
  };
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = (req.url || '/').split('?')[0];
      const rel = reqPath === '/' ? 'index.html' : reqPath.replace(/^\/+/, '');
      const full = path.resolve(rootDir, rel);
      if (!full.startsWith(rootDir) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
        res.statusCode = 404;
        res.end('Not found');
        return;
      }
      const ext = path.extname(full);
      res.setHeader('Content-Type', mime[ext] || 'application/octet-stream');
      fs.createReadStream(full).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, url: `http://127.0.0.1:${addr.port}/` });
    });
  });
}

async function runBrowserAudit() {
  const { chromium } = require('playwright');
  const { server, url } = await startStaticServer(HUB_DIR);
  const browser = await chromium.launch();
  const issues = [];

  try {
    const viewports = [
      { name: 'desktop', width: 1440, height: 900 },
      { name: 'mobile', width: 375, height: 812 }
    ];

    for (const vp of viewports) {
      const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
      const consoleErrors = [];
      const pageErrors = [];
      const failedRequests = [];

      page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
      page.on('pageerror', (e) => pageErrors.push(e.message));
      page.on('request', (req) => {
        const u = req.url();
        if (!u.startsWith(url) && !u.startsWith('data:') && !u.startsWith('blob:')) {
          failedRequests.push(`external-network-dependency ${u}`);
        }
      });
      page.on('response', (res) => {
        if (res.status() >= 400 && res.url().startsWith(url)) {
          failedRequests.push(`${res.status()} ${res.url()}`);
        }
      });

      const vpStartMs = Date.now();
      const inspectDom = async (label) => {
        const isSimOnly = /(?:^|-)sim-/.test(label);
        const res = await page.evaluate((simOnly) => {
          const catalogView = document.getElementById('catalogView');
          const lessonView = document.getElementById('lessonView');
          const simHost = document.getElementById('lessonSimulatorHost');
          const lessonVisible = Boolean(lessonView && !lessonView.classList.contains('hidden'));
          const scope = simOnly && simHost
            ? simHost
            : (lessonVisible ? lessonView : (catalogView && !catalogView.classList.contains('hidden') ? catalogView : document.body));

          const katexCount = scope.querySelectorAll('.katex').length;
          const katexErrors = Array.from(scope.querySelectorAll('.katex-error')).map((e) => e.textContent);
          const visibleText = scope.innerText || '';
          const hasBadTokens = /\bundefined\b|\bNaN\b/.test(visibleText);

          // Check visible text nodes for unrendered $...$ using FILTER_REJECT on hidden/katex subtrees
          const unrendered = [];
          const walker = document.createTreeWalker(scope, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
            acceptNode(n) {
              if (n.nodeType === Node.ELEMENT_NODE) {
                const tag = n.tagName;
                if (tag === 'SCRIPT' || tag === 'STYLE' || n.classList.contains('katex') || n.classList.contains('hidden')) {
                  return NodeFilter.FILTER_REJECT;
                }
                if (tag === 'DETAILS' && !n.open) {
                  // Closed details keep only their <summary> visible; check direct summary later or let inner loop check display
                }
                if (window.getComputedStyle(n).display === 'none') {
                  return NodeFilter.FILTER_REJECT;
                }
                return NodeFilter.FILTER_SKIP;
              }
              return n.textContent.includes('$') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
            }
          });
          let node;
          while ((node = walker.nextNode())) {
            const el = node.parentElement;
            if (!el || el.closest('details:not([open]) > :not(summary)')) continue;
            unrendered.push(node.textContent.trim().slice(0, 80));
          }

          const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;

          // Check rendered KaTeX nodes for leaked Arabic text (e.g., from broken $$ delimiters)
          const katexArabic = [];
          scope.querySelectorAll('.katex-html').forEach((kh) => {
            if (/[\u0600-\u06FF]/.test(kh.textContent || '')) {
              katexArabic.push((kh.textContent || '').trim().slice(0, 60));
            }
          });

          // Check visible SVGs inside lessonView for text / KaTeX foreignObject clipping or overlaps
          const svgIssues = [];
          if (!simOnly && lessonVisible) {
            lessonView.querySelectorAll('svg').forEach((svg, idx) => {
              const sr = svg.getBoundingClientRect();
              if (sr.width === 0 || sr.height === 0) return;
              const items = [];
              svg.querySelectorAll('text').forEach((t) => {
                const r = t.getBoundingClientRect();
                if (r.width === 0 || r.height === 0) return;
                const info = {
                  txt: t.textContent.trim(),
                  l: r.left - sr.left,
                  r: r.right - sr.left,
                  t: r.top - sr.top,
                  b: r.bottom - sr.top
                };
                if (info.l < -2 || info.r > sr.width + 2 || info.t < -2 || info.b > sr.height + 2) {
                  svgIssues.push(`svg[${idx}] clipped text ${JSON.stringify(info.txt)}`);
                }
                items.push(info);
              });
              svg.querySelectorAll('.euler-svg-fo-inner').forEach((div) => {
                const k = div.querySelector('.katex') || div;
                const r = k.getBoundingClientRect();
                if (r.width === 0 || r.height === 0) return;
                const info = {
                  txt: (div.getAttribute('data-svg-math') || div.textContent || '').trim().slice(0, 48),
                  l: r.left - sr.left,
                  r: r.right - sr.left,
                  t: r.top - sr.top,
                  b: r.bottom - sr.top
                };
                if (info.l < -2 || info.r > sr.width + 2 || info.t < -2 || info.b > sr.height + 2) {
                  svgIssues.push(`svg[${idx}] clipped katex ${JSON.stringify(info.txt)}`);
                }
                items.push(info);
              });
              for (let i = 0; i < items.length; i++) {
                for (let j = i + 1; j < items.length; j++) {
                  const a = items[i], b = items[j];
                  const ix = Math.max(0, Math.min(a.r, b.r) - Math.max(a.l, b.l));
                  const iy = Math.max(0, Math.min(a.b, b.b) - Math.max(a.t, b.t));
                  if (ix > 2 && iy > 2) {
                    svgIssues.push(`svg[${idx}] overlap (${JSON.stringify(a.txt)} vs ${JSON.stringify(b.txt)})`);
                  }
                }
              }
            });
          }

          // Verify all Quick Nav jump targets resolve cleanly when lessonView is active
          const navIssues = [];
          if (!simOnly && lessonVisible) {
            document.querySelectorAll('#lessonQuickNavBar [data-scroll-to]').forEach((navBtn) => {
              const tid = navBtn.getAttribute('data-scroll-to');
              const target = tid ? document.getElementById(tid) : null;
              if (!target || target.classList.contains('hidden')) {
                navIssues.push(`missing-or-hidden-scroll-target:${tid}`);
              }
            });
          }

          return { katexCount, katexErrors, katexArabic, hasBadTokens, unrendered, overflow, svgIssues, navIssues };
        }, isSimOnly);

        if (res.katexErrors.length > 0) issues.push(`[${vp.name}] ${label}: KaTeX errors: ${JSON.stringify(res.katexErrors)}`);
        if (res.katexArabic.length > 0) issues.push(`[${vp.name}] ${label}: Arabic text leaked inside rendered KaTeX: ${JSON.stringify(res.katexArabic)}`);
        if (res.hasBadTokens) issues.push(`[${vp.name}] ${label}: found undefined/NaN in visible text`);
        if (res.unrendered.length > 0) issues.push(`[${vp.name}] ${label}: unrendered $ tokens: ${JSON.stringify(res.unrendered)}`);
        if (res.overflow) issues.push(`[${vp.name}] ${label}: horizontal overflow detected`);
        if (res.svgIssues.length > 0) issues.push(`[${vp.name}] ${label}: SVG layout issues: ${JSON.stringify(res.svgIssues)}`);
        if (res.navIssues.length > 0) issues.push(`[${vp.name}] ${label}: Quick Nav anchor issues: ${JSON.stringify(res.navIssues)}`);
        return res;
      };

      await page.goto(url, { waitUntil: 'networkidle' });
      await page.waitForTimeout(500);
      await inspectDom('catalog-math');

      // Test search & filter
      await page.fill('#catalogSearchInput', 'الاتصال');
      await page.waitForTimeout(150);
      const matchedCards = await page.locator('[data-lesson-card]').count();
      if (matchedCards < 1) issues.push(`[${vp.name}] search filter for الاتصال returned 0 cards`);
      await page.fill('#catalogSearchInput', '');

      for (const subj of ['physics', 'chemistry', 'math']) {
        await page.click(`#tab-${subj}`);
        await page.waitForTimeout(300);
        await inspectDom(`catalog-${subj}`);
      }

      // Open active lessons via hash navigation
      await page.evaluate(() => { window.location.hash = '#/lesson/math-01'; });
      await page.waitForTimeout(800);
      const mathStats = await inspectDom('lesson-math-01');
      if (mathStats.katexCount < 1500) issues.push(`[${vp.name}] math-01 expected >1500 KaTeX nodes, got ${mathStats.katexCount}`);

      // Verify unified toggle-all & individual collapsible solutions in math-01
      const mathCollapseCheck = async (expectedOpen, phaseLabel) => {
        const state = await page.evaluate(() => {
          const btn = document.getElementById('btnToggleAllSolutions');
          const expectedIds = [
            'ax3-solution', 'ax3-synth-solution',
            'ax4-solution', 'ax4-synth-solution',
            'ax5-solution', 'ax5-synth-solution',
            'ds1-master-solution'
          ];
          const panels = expectedIds.map((id) => {
            const el = document.getElementById(id);
            const trig = document.querySelector(`[onclick*="'${id}'"], [onclick*='"${id}"']`);
            return {
              id,
              exists: Boolean(el),
              hidden: el ? el.classList.contains('hidden') : null,
              ariaExpanded: trig ? trig.getAttribute('aria-expanded') : null
            };
          });
          const axisDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details')).map((d) => d.open);
          const lexDetails = document.querySelector('#lessonLexiqueCard details');
          return {
            expandedDataset: btn ? btn.dataset.expanded : null,
            panels,
            axisDetails,
            lexiqueOpen: lexDetails ? lexDetails.open : null
          };
        });
        if (state.expandedDataset !== String(expectedOpen)) {
          issues.push(`[${vp.name}] math-01 ${phaseLabel}: #btnToggleAllSolutions dataset.expanded=${state.expandedDataset}, expected ${expectedOpen}`);
        }
        for (const p of state.panels) {
          if (!p.exists) issues.push(`[${vp.name}] math-01 ${phaseLabel}: missing solution panel #${p.id}`);
          else if (p.hidden !== !expectedOpen) {
            issues.push(`[${vp.name}] math-01 ${phaseLabel}: panel #${p.id} hidden=${p.hidden}, expected ${!expectedOpen}`);
          }
          if (p.ariaExpanded !== String(expectedOpen)) {
            issues.push(`[${vp.name}] math-01 ${phaseLabel}: trigger for #${p.id} aria-expanded=${p.ariaExpanded}, expected ${expectedOpen}`);
          }
        }
        if (state.axisDetails.length < 3 || state.axisDetails.some((o) => o !== expectedOpen)) {
          issues.push(`[${vp.name}] math-01 ${phaseLabel}: axis <details> states=${JSON.stringify(state.axisDetails)}, expected all ${expectedOpen}`);
        }
        if (state.lexiqueOpen !== false) {
          issues.push(`[${vp.name}] math-01 ${phaseLabel}: #lessonLexiqueCard <details> unexpectedly changed to open=${state.lexiqueOpen}`);
        }
      };

      await mathCollapseCheck(false, 'initial-collapsed');
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(300);
      await mathCollapseCheck(true, 'after-expand-all');
      await inspectDom('lesson-math-01-expanded');
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(150);
      await mathCollapseCheck(false, 'after-collapse-all');

      // Test individual collapsible solution trigger click & aria sync
      await page.click('[onclick*="ax3-solution"]');
      await page.waitForTimeout(100);
      const ax3Open = await page.evaluate(() => {
        const el = document.getElementById('ax3-solution');
        const tr = document.querySelector('[onclick*="ax3-solution"]');
        return Boolean(el && !el.classList.contains('hidden') && tr && tr.getAttribute('aria-expanded') === 'true');
      });
      if (!ax3Open) issues.push(`[${vp.name}] math-01: clicking individual toggle button for #ax3-solution failed`);
      await page.click('[onclick*="ax3-solution"]');
      await page.waitForTimeout(100);

      // Test all 6 simulator modes + sub-models
      for (const mode of ['continuity', 'piecewise', 'composite', 'tvi', 'reciprocal', 'rootn']) {
        await page.click(`[data-sim-mode="${mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`sim-${mode}`);
        if (mode === 'reciprocal') {
          for (let i = 0; i < 3; i++) {
            await page.click(`[data-func-idx="${i}"]`);
            await page.waitForTimeout(100);
            await inspectDom(`sim-reciprocal-${i}`);
          }
        } else if (mode === 'rootn') {
          for (let i = 0; i < 6; i++) {
            await page.click(`[data-rootn-idx="${i}"]`);
            await page.waitForTimeout(100);
            await inspectDom(`sim-rootn-${i}`);
          }
        }
      }

      // Cold deep-link open phys-01 in a fresh navigation to verify router + subject state sync
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/phys-01`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const physToggleOk = await page.evaluate(() => {
        const sol = document.getElementById('phys1-master-solution');
        const tr = document.querySelector('[onclick*="phys1-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && axDetails.length >= 3 && axDetails.every((d) => d.open)
        );
      });
      if (!physToggleOk) issues.push(`[${vp.name}] phys-01: #btnToggleAllSolutions did not expand #phys1-master-solution and all axis <details>`);
      const physStats = await inspectDom('lesson-phys-01');
      if (physStats.katexCount < 600) issues.push(`[${vp.name}] phys-01 expected >=600 KaTeX nodes, got ${physStats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const physCollapsedOk = await page.evaluate(() => {
        const sol = document.getElementById('phys1-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.every((d) => !d.open));
      });
      if (!physCollapsedOk) issues.push(`[${vp.name}] phys-01: #btnToggleAllSolutions did not collapse #phys1-master-solution and axis <details>`);

      // Test all 5 phys-01 simulator modes + animation + polarity, tension & delay controls
      for (const pMode of ['transverse', 'longitudinal', 'superposition', 'tension', 'delay']) {
        await page.click(`[data-phys-mode="${pMode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`phys-sim-${pMode}`);
        if (pMode === 'transverse') {
          await page.click('#physPlayBtn');
          await page.waitForTimeout(250);
          await page.click('#physPlayBtn');
          await inspectDom('phys-sim-transverse-animated');
        } else if (pMode === 'superposition') {
          await page.click('[data-super-polar="same"]');
          await page.waitForTimeout(100);
          await inspectDom('phys-sim-superposition-same');
          await page.click('[data-super-polar="opposite"]');
        } else if (pMode === 'tension') {
          await page.evaluate(() => {
            const fEl = document.getElementById('physTensionSlider');
            const mEl = document.getElementById('physMuSlider');
            fEl.value = '0.8';
            fEl.dispatchEvent(new Event('input'));
            mEl.value = '50';
            mEl.dispatchEvent(new Event('input'));
          });
          await page.waitForTimeout(100);
          const vTxt = (await page.textContent('#mVal_v') || '').replace(/[\u00a0\u2009\s]+/g, ' ');
          if (!vTxt.includes('4.00 m/s')) {
            issues.push(`[${vp.name}] phys-sim-tension expected 4.00 m/s, got ${vTxt}`);
          }
          await inspectDom('phys-sim-tension-updated');
        } else if (pMode === 'delay') {
          await page.click('[data-delay-shape="sym"]');
          await page.waitForTimeout(100);
          await inspectDom('phys-sim-delay-sym');
          await page.click('[data-delay-shape="asym"]');
          await page.evaluate(() => {
            const xEl = document.getElementById('physXmSlider');
            xEl.value = '3.0';
            xEl.dispatchEvent(new Event('input'));
          });
          await page.waitForTimeout(100);
          const tauTxt = (await page.textContent('#mVal_tau') || '').replace(/[\u00a0\u2009\s]+/g, ' ');
          if (!tauTxt.includes('1.50 s')) {
            issues.push(`[${vp.name}] phys-sim-delay expected 1.50 s, got ${tauTxt}`);
          }
          await inspectDom('phys-sim-delay-updated');
        }
      }

      // Verify back button returns to Physics catalog (not Math!)
      await page.click('#btnBackToCatalog');
      await page.waitForTimeout(250);
      const backBannerText = await page.textContent('#subjectBanner');
      if (!backBannerText.includes('الفيزياء')) {
        issues.push(`[${vp.name}] back button from deep-linked phys-01 did not return to physics catalog`);
      }

      // Cold deep-link open chem-01 to verify Chemistry modules, Lexique, Simulator & KaTeX
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/chem-01`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.evaluate(() => {
        document.querySelectorAll('details').forEach((d) => { d.open = true; });
      });
      await page.waitForTimeout(200);
      const chemStats = await inspectDom('lesson-chem-01');
      if (chemStats.katexCount < 700) issues.push(`[${vp.name}] chem-01 expected >=700 KaTeX nodes, got ${chemStats.katexCount}`);

      // Test toggle-all-solutions expand + collapse (including #chem1-master-solution) & all 4 chem-01 simulator modes
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(150);
      const chemToggleOk = await page.evaluate(() => {
        const sol = document.getElementById('chem1-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && !sol.classList.contains('hidden') && axDetails.length >= 2 && axDetails.every((d) => d.open));
      });
      if (!chemToggleOk) issues.push(`[${vp.name}] chem-01: #btnToggleAllSolutions did not expand #chem1-master-solution and all axis <details>`);
      await inspectDom('lesson-chem-01-solutions-open');
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const chemCollapsed = await page.evaluate(() => {
        const sol = document.getElementById('chem1-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.every((d) => !d.open));
      });
      if (!chemCollapsed) issues.push(`[${vp.name}] chem-01: #btnToggleAllSolutions did not collapse #chem1-master-solution and axis <details>`);
      for (const cMode of ['redox-beaker', 'metal-acid', 'dosage-redox', 'kinetics-factors']) {
        await page.click(`[data-chem-mode="${cMode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`chem-sim-${cMode}`);
        if (cMode === 'redox-beaker') {
          await page.click('[data-chem-rxn="permanganate"]');
          await page.waitForTimeout(100);
          await inspectDom('chem-sim-permanganate');
          await page.click('#chemPlayBtn');
          await page.waitForTimeout(200);
          await page.click('#chemPlayBtn');
          await page.click('[data-chem-rxn="iodide"]');
        } else if (cMode === 'metal-acid') {
          await page.evaluate(() => {
            const p = document.getElementById('chemProgSlider');
            p.value = '1.00';
            p.dispatchEvent(new Event('input'));
          });
          await page.waitForTimeout(100);
          const vH2 = (await page.textContent('#cVal_vh2') || '').replace(/[\u00a0\u2009\s]+/g, ' ');
          if (!vH2.includes('192.0 mL')) {
            issues.push(`[${vp.name}] chem-sim-metal-acid expected 192.0 mL at full progress, got ${vH2}`);
          }
          await inspectDom('chem-sim-metal-acid-updated');
        } else if (cMode === 'dosage-redox') {
          await page.evaluate(() => {
            const vEl = document.getElementById('chemDosageVSlider');
            vEl.value = '12.0';
            vEl.dispatchEvent(new Event('input'));
          });
          await page.waitForTimeout(100);
          const veTxt = (await page.textContent('#cVal_ve') || '').replace(/[\u00a0\u2009\s]+/g, ' ');
          const eqTxt = await page.textContent('#cVal_eqstate');
          if (!veTxt.includes('12.0 mL') || !eqTxt.includes('V = V_E')) {
            issues.push(`[${vp.name}] chem-sim-dosage expected V_E = 12.0 mL at equivalence, got ${veTxt} / ${eqTxt}`);
          }
          await inspectDom('chem-sim-dosage-equivalence');
        } else if (cMode === 'kinetics-factors') {
          await page.evaluate(() => {
            const tEl = document.getElementById('chemTempSlider');
            tEl.value = '50';
            tEl.dispatchEvent(new Event('input'));
          });
          await page.click('#chemTrempeBtn');
          await page.waitForTimeout(100);
          const kStateTxt = await page.textContent('#cVal_kstate');
          if (!kStateTxt.includes('السقي')) {
            issues.push(`[${vp.name}] chem-sim-kinetics expected active Trempe state after clicking #chemTrempeBtn, got ${kStateTxt}`);
          }
          await inspectDom('chem-sim-kinetics-trempe');
        }
      }

      await page.click('#btnBackToCatalog');
      await page.waitForTimeout(250);
      const chemBackBanner = await page.textContent('#subjectBanner');
      if (!chemBackBanner.includes('الكيمياء')) {
        issues.push(`[${vp.name}] back button from deep-linked chem-01 did not return to chemistry catalog`);
      }

      // Cold deep-link open math-02 to verify m02-ax1..m02-ax4, Lexique, #math2-master-solution, 4 sim modes & SVGs
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/math-02`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(200);
      const math2Open = await page.evaluate(() => {
        const sol = document.getElementById('math2-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && !sol.classList.contains('hidden') && axDetails.length >= 4 && axDetails.every((d) => d.open));
      });
      if (!math2Open) issues.push(`[${vp.name}] math-02: #btnToggleAllSolutions did not expand #math2-master-solution and all 4 axis <details>`);
      const math2Stats = await inspectDom('lesson-math-02');
      if (math2Stats.katexCount < 800) issues.push(`[${vp.name}] math-02 expected >=800 KaTeX nodes, got ${math2Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const math2Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('math2-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.every((d) => !d.open));
      });
      if (!math2Collapsed) issues.push(`[${vp.name}] math-02: #btnToggleAllSolutions did not collapse #math2-master-solution and axis <details>`);
      for (const m2Mode of ['secant-tangent', 'concavity-inflexion', 'branches-infinies', 'inverse-deriv']) {
        await page.click(`[data-m2-mode="${m2Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`math2-sim-${m2Mode}`);
        if (m2Mode === 'branches-infinies') {
          await page.click('[data-m2-branch="3"]');
          await page.waitForTimeout(100);
          await inspectDom('math2-sim-branch-diag');
        }
      }

      // Cold deep-link open phys-02 to verify p02-ax1..p02-ax3, Lexique, #phys2-master-solution, 4 sim modes, SVGs & KaTeX
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/phys-02`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const phys2Open = await page.evaluate(() => {
        const sol = document.getElementById('phys2-master-solution');
        const tr = document.querySelector('[onclick*="phys2-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && axDetails.length >= 3 && axDetails.every((d) => d.open)
        );
      });
      if (!phys2Open) issues.push(`[${vp.name}] phys-02: #btnToggleAllSolutions did not expand #phys2-master-solution and all 3 axis <details>`);
      const phys2Stats = await inspectDom('lesson-phys-02');
      if (phys2Stats.katexCount < 600) issues.push(`[${vp.name}] phys-02 expected >=600 KaTeX nodes, got ${phys2Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const phys2Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('phys2-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.every((d) => !d.open));
      });
      if (!phys2Collapsed) issues.push(`[${vp.name}] phys-02: #btnToggleAllSolutions did not collapse #phys2-master-solution and axis <details>`);
      for (const p2Mode of ['double-period', 'phase-compare', 'stroboscope', 'diffraction']) {
        await page.click(`[data-phys2-mode="${p2Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`phys2-sim-${p2Mode}`);
        if (p2Mode === 'phase-compare') {
          await page.click('[data-p2-ratio="0.5"]');
          await page.waitForTimeout(100);
          const oppState = await page.textContent('#p2Val_state');
          if (!oppState.includes('تعاكس')) issues.push(`[${vp.name}] phys2-sim-phase expected opposition state, got ${oppState}`);
          await inspectDom('phys2-sim-phase-opposition');
        } else if (p2Mode === 'stroboscope') {
          await page.click('[data-p2-ne="21"]');
          await page.waitForTimeout(100);
          await inspectDom('phys2-sim-stroboscope-inverse');
        } else if (p2Mode === 'diffraction') {
          await page.click('[data-p2-medium="nondispersive"]');
          await page.waitForTimeout(100);
          await inspectDom('phys2-sim-diffraction-nondispersive');
          await page.click('[data-p2-medium="dispersive"]');
        }
      }

      // Cold deep-link open chem-02 to verify c02-ax1..ax2, Lexique, #chem2-master-solution, 4 sim modes, SVGs & KaTeX
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/chem-02`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const chem2Open = await page.evaluate(() => {
        const sol = document.getElementById('chem2-master-solution');
        const tr = document.querySelector('[onclick*="chem2-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && axDetails.length >= 2 && axDetails.every((d) => d.open)
        );
      });
      if (!chem2Open) issues.push(`[${vp.name}] chem-02: #btnToggleAllSolutions did not expand #chem2-master-solution and all 2 axis <details>`);
      const chem2Stats = await inspectDom('lesson-chem-02');
      if (chem2Stats.katexCount < 600) issues.push(`[${vp.name}] chem-02 expected >=600 KaTeX nodes, got ${chem2Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const chem2Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('chem2-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.every((d) => !d.open));
      });
      if (!chem2Collapsed) issues.push(`[${vp.name}] chem-02: #btnToggleAllSolutions did not collapse #chem2-master-solution and axis <details>`);
      for (const c2Mode of ['manometry', 'conductimetry', 'tangent-speed', 'kinetic-compare']) {
        await page.click(`[data-c2-mode="${c2Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`chem2-sim-${c2Mode}`);
        if (c2Mode === 'conductimetry') {
          await page.click('[data-c2-cond="hydrolysis"]');
          await page.waitForTimeout(100);
          await inspectDom('chem2-sim-hydrolysis');
          await page.click('[data-c2-cond="saponification"]');
        } else if (c2Mode === 'kinetic-compare') {
          await page.click('[data-c2-dilute="yes"]');
          await page.waitForTimeout(100);
          await inspectDom('chem2-sim-diluted');
          await page.click('[data-c2-dilute="no"]');
        }
      }

      // Cold deep-link open math-03 to verify m03-ax1..m03-ax3, Lexique, #math3-master-solution, 4 sim modes, SVGs & KaTeX
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/math-03`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const math3Open = await page.evaluate(() => {
        const sol = document.getElementById('math3-master-solution');
        const tr = document.querySelector('[onclick*="math3-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && axDetails.length >= 3 && axDetails.every((d) => d.open)
        );
      });
      if (!math3Open) issues.push(`[${vp.name}] math-03: #btnToggleAllSolutions did not expand #math3-master-solution and all 3 axis <details>`);
      const math3Stats = await inspectDom('lesson-math-03');
      if (math3Stats.katexCount < 750) issues.push(`[${vp.name}] math-03 expected >=750 KaTeX nodes, got ${math3Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const math3Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('math3-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.every((d) => !d.open));
      });
      if (!math3Collapsed) issues.push(`[${vp.name}] math-03: #btnToggleAllSolutions did not collapse #math3-master-solution and axis <details>`);
      for (const m3Mode of ['cobweb', 'geometric', 'squeeze', 'contraction']) {
        await page.click(`[data-m3-mode="${m3Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`math3-sim-${m3Mode}`);
        if (m3Mode === 'cobweb') {
          await page.click('[data-m3-cob="1"]');
          await page.waitForTimeout(100);
          await inspectDom('math3-sim-cobweb-spiral');
          await page.click('[data-m3-cob="2"]');
          await page.waitForTimeout(100);
          await inspectDom('math3-sim-cobweb-basin');
          await page.click('[data-m3-cob="0"]');
        } else if (m3Mode === 'geometric') {
          await page.click('[data-m3-q="-1.12"]');
          await page.waitForTimeout(100);
          await inspectDom('math3-sim-geom-neg');
          await page.click('[data-m3-q="0.78"]');
        }
      }

      // Cold deep-link open phys-03 to verify p03-ax1..p03-ax2, Lexique, #phys3-master-solution, 4 sim modes, SVGs & KaTeX
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/phys-03`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const phys3Open = await page.evaluate(() => {
        const sol = document.getElementById('phys3-master-solution');
        const tr = document.querySelector('[onclick*="phys3-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && axDetails.length >= 2 && axDetails.every((d) => d.open)
        );
      });
      if (!phys3Open) issues.push(`[${vp.name}] phys-03: #btnToggleAllSolutions did not expand #phys3-master-solution and all 2 axis <details>`);
      const phys3Stats = await inspectDom('lesson-phys-03');
      if (phys3Stats.katexCount < 400) issues.push(`[${vp.name}] phys-03 expected >=400 KaTeX nodes, got ${phys3Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const phys3Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('phys3-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.every((d) => !d.open));
      });
      if (!phys3Collapsed) issues.push(`[${vp.name}] phys-03: #btnToggleAllSolutions did not collapse #phys3-master-solution and axis <details>`);
      for (const p3Mode of ['diffraction', 'calibration', 'refractive', 'dispersion']) {
        await page.click(`[data-phys3-mode="${p3Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`phys3-sim-${p3Mode}`);
        if (p3Mode === 'diffraction') {
          await page.click('[data-p3-orient="horizontal"]');
          await page.waitForTimeout(100);
          await inspectDom('phys3-sim-diff-horiz');
          await page.click('[data-p3-orient="vertical"]');
        } else if (p3Mode === 'refractive') {
          await page.click('[data-p3-med="2"]');
          await page.waitForTimeout(100);
          await inspectDom('phys3-sim-med-flint');
        } else if (p3Mode === 'dispersion') {
          await page.click('[data-p3-source="laser"]');
          await page.waitForTimeout(100);
          await inspectDom('phys3-sim-disp-laser');
          await page.click('[data-p3-source="white"]');
        }
      }

      // Cold deep-link open chem-03 to verify c03-ax1..c03-ax2, Lexique, #chem3-master-solution, 4 sim modes, SVGs & KaTeX
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/chem-03`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const chem3Open = await page.evaluate(() => {
        const sol = document.getElementById('chem3-master-solution');
        const tr = document.querySelector('[onclick*="chem3-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && axDetails.length >= 2 && axDetails.every((d) => d.open)
        );
      });
      if (!chem3Open) issues.push(`[${vp.name}] chem-03: #btnToggleAllSolutions did not expand #chem3-master-solution and all 2 axis <details>`);
      const chem3Stats = await inspectDom('lesson-chem-03');
      if (chem3Stats.katexCount < 420) issues.push(`[${vp.name}] chem-03 expected >=420 KaTeX nodes, got ${chem3Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const chem3Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('chem3-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.every((d) => !d.open));
      });
      if (!chem3Collapsed) issues.push(`[${vp.name}] chem-03: #btnToggleAllSolutions did not collapse #chem3-master-solution and axis <details>`);
      for (const c3Mode of ['ph-scale', 'tau-compare', 'equilibrium', 'dilution']) {
        await page.click(`[data-c3-mode="${c3Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`chem3-sim-${c3Mode}`);
        if (c3Mode === 'ph-scale') {
          await page.click('[data-c3-acid="strong"]');
          await page.waitForTimeout(100);
          await inspectDom('chem3-sim-ph-strong');
          await page.click('[data-c3-acid="weak"]');
        } else if (c3Mode === 'dilution') {
          await page.click('[data-c3-species="base"]');
          await page.waitForTimeout(100);
          await inspectDom('chem3-sim-dil-base');
          await page.click('[data-c3-species="acid"]');
        }
      }

      // Cold deep-link open math-04 to verify m04-ax1..m04-ax2, Lexique, #math4-master-solution, 4 sim modes, SVGs & KaTeX
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/math-04`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const math4Open = await page.evaluate(() => {
        const sol = document.getElementById('math4-master-solution');
        const tr = document.querySelector('[onclick*="math4-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && axDetails.length >= 2 && axDetails.every((d) => d.open)
        );
      });
      if (!math4Open) issues.push(`[${vp.name}] math-04: #btnToggleAllSolutions did not expand #math4-master-solution and all 2 axis <details>`);
      const math4Stats = await inspectDom('lesson-math-04');
      if (math4Stats.katexCount < 500) issues.push(`[${vp.name}] math-04 expected >=500 KaTeX nodes, got ${math4Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const math4Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('math4-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.every((d) => !d.open));
      });
      if (!math4Collapsed) issues.push(`[${vp.name}] math-04: #btnToggleAllSolutions did not collapse #math4-master-solution and axis <details>`);
      for (const m4Mode of ['family', 'geometry', 'domain', 'verify']) {
        await page.click(`[data-m4-mode="${m4Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`math4-sim-${m4Mode}`);
        if (m4Mode === 'geometry') {
          await page.click('[data-m4-geo="1"]');
          await page.waitForTimeout(100);
          await inspectDom('math4-sim-geo-rational');
          await page.click('[data-m4-geo="0"]');
        } else if (m4Mode === 'domain') {
          await page.click('[data-m4-dom="same"]');
          await page.waitForTimeout(100);
          await inspectDom('math4-sim-dom-same');
          await page.click('[data-m4-dom="jump"]');
        } else if (m4Mode === 'verify') {
          await page.click('[data-m4-up="2"]');
          await page.waitForTimeout(100);
          await inspectDom('math4-sim-verify-trig');
          await page.click('[data-m4-up="0"]');
        }
      }

      // Cold deep-link open phys-04 to verify p04-ax1..p04-ax2, Lexique, #phys4-master-solution, 4 sim modes, SVGs & KaTeX
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/phys-04`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const phys4Open = await page.evaluate(() => {
        const sol = document.getElementById('phys4-master-solution');
        const tr = document.querySelector('[onclick*="phys4-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && axDetails.length >= 2 && axDetails.every((d) => d.open)
        );
      });
      if (!phys4Open) issues.push(`[${vp.name}] phys-04: #btnToggleAllSolutions did not expand #phys4-master-solution and all 2 axis <details>`);
      const phys4Stats = await inspectDom('lesson-phys-04');
      if (phys4Stats.katexCount < 500) issues.push(`[${vp.name}] phys-04 expected >=500 KaTeX nodes, got ${phys4Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const phys4Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('phys4-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.every((d) => !d.open));
      });
      if (!phys4Collapsed) issues.push(`[${vp.name}] phys-04: #btnToggleAllSolutions did not collapse #phys4-master-solution and axis <details>`);
      for (const p4Mode of ['segre', 'decay', 'isotope', 'dating']) {
        await page.click(`[data-phys4-mode="${p4Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`phys4-sim-${p4Mode}`);
        if (p4Mode === 'segre') {
          await page.click('[data-p4-decay="2"]');
          await page.waitForTimeout(100);
          await inspectDom('phys4-sim-segre-betaplus');
          await page.click('[data-p4-decay="0"]');
        } else if (p4Mode === 'dating') {
          await page.click('[data-p4-rock="rock"]');
          await page.waitForTimeout(100);
          await inspectDom('phys4-sim-dating-rock');
          await page.click('[data-p4-rock="c14"]');
        }
      }

      // Cold deep-link open chem-04 to verify c04-ax1..c04-ax2, lexique, simulator, master exam, SVGs, KaTeX & toggleAll
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/chem-04`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const chem4Open = await page.evaluate(() => {
        const sol = document.getElementById('chem4-master-solution');
        const tr = document.querySelector('[onclick*="chem4-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && axDetails.length >= 2 && axDetails.every((d) => d.open)
        );
      });
      if (!chem4Open) issues.push(`[${vp.name}] chem-04: #btnToggleAllSolutions did not expand #chem4-master-solution and all 2 axis <details>`);
      const chem4Stats = await inspectDom('lesson-chem-04');
      if (chem4Stats.katexCount < 500) issues.push(`[${vp.name}] chem-04 expected >=500 KaTeX nodes, got ${chem4Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const chem4Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('chem4-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.every((d) => !d.open));
      });
      if (!chem4Collapsed) issues.push(`[${vp.name}] chem-04: #btnToggleAllSolutions did not collapse #chem4-master-solution and axis <details>`);
      for (const c4Mode of ['quotient', 'conductance', 'influence', 'equation']) {
        await page.click(`[data-c4-mode="${c4Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`chem4-sim-${c4Mode}`);
        if (c4Mode === 'quotient') {
          await page.click('[data-c4-temp="60"]');
          await page.waitForTimeout(100);
          await inspectDom('chem4-sim-quotient-60');
          await page.click('[data-c4-temp="25"]');
        } else if (c4Mode === 'conductance') {
          await page.click('[data-c4-acid="1"]');
          await page.click('[data-c4-cell="toggle"]');
          await page.waitForTimeout(100);
          await inspectDom('chem4-sim-conductance-alt');
          await page.click('[data-c4-acid="0"]');
          await page.click('[data-c4-cell="toggle"]');
        } else if (c4Mode === 'equation') {
          await page.click('[data-c4-trans="reverse"]');
          await page.waitForTimeout(100);
          await inspectDom('chem4-sim-equation-rev');
          await page.click('[data-c4-trans="base"]');
        }
      }

      // Cold deep-link open math-05 to verify m05-ax1..m05-ax3, lexique, simulator, master exam, SVGs, KaTeX & toggleAll
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/math-05`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const math5Open = await page.evaluate(() => {
        const sol = document.getElementById('math5-master-solution');
        const tr = document.querySelector('[onclick*="math5-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && axDetails.length >= 3 && axDetails.every((d) => d.open)
        );
      });
      if (!math5Open) issues.push(`[${vp.name}] math-05: #btnToggleAllSolutions did not expand #math5-master-solution and all 3 axis <details>`);
      const math5Stats = await inspectDom('lesson-math-05');
      if (math5Stats.katexCount < 500) issues.push(`[${vp.name}] math-05 expected >=500 KaTeX nodes, got ${math5Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const math5Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('math5-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.every((d) => !d.open));
      });
      if (!math5Collapsed) issues.push(`[${vp.name}] math-05: #btnToggleAllSolutions did not collapse #math5-master-solution and axis <details>`);
      for (const m5Mode of ['ln-explore', 'limits', 'base-a', 'log-deriv']) {
        await page.click(`[data-m5-mode="${m5Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`math5-sim-${m5Mode}`);
        if (m5Mode === 'ln-explore') {
          await page.click('[data-m5-cmp="growth"]');
          await page.waitForTimeout(100);
          await inspectDom('math5-sim-ln-growth');
          await page.click('[data-m5-cmp="tangent"]');
        } else if (m5Mode === 'limits') {
          await page.click('[data-m5-lim="zero"]');
          await page.waitForTimeout(100);
          await inspectDom('math5-sim-lim-zero');
          await page.click('[data-m5-lim="inf"]');
        } else if (m5Mode === 'base-a') {
          await page.click('[data-m5-base="2"]');
          await page.waitForTimeout(100);
          await inspectDom('math5-sim-base-2');
          await page.click('[data-m5-base="0.5"]');
        } else if (m5Mode === 'log-deriv') {
          await page.click('[data-m5-abs="toggle"]');
          await page.waitForTimeout(100);
          await inspectDom('math5-sim-deriv-noabs');
          await page.click('[data-m5-abs="toggle"]');
        }
      }

      // Cold deep-link open phys-05 to verify p05-ax1..p05-ax2, lexique, simulator, master exam, SVGs, KaTeX & toggleAll
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/phys-05`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const phys5Open = await page.evaluate(() => {
        const sol = document.getElementById('phys5-master-solution');
        const tr = document.querySelector('[onclick*="phys5-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && axDetails.length >= 2 && axDetails.every((d) => d.open)
        );
      });
      if (!phys5Open) issues.push(`[${vp.name}] phys-05: #btnToggleAllSolutions did not expand #phys5-master-solution and all 2 axis <details>`);
      const phys5Stats = await inspectDom('lesson-phys-05');
      if (phys5Stats.katexCount < 380) issues.push(`[${vp.name}] phys-05 expected >=380 KaTeX nodes, got ${phys5Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const phys5Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('phys5-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.every((d) => !d.open));
      });
      if (!phys5Collapsed) issues.push(`[${vp.name}] phys-05: #btnToggleAllSolutions did not collapse #phys5-master-solution and axis <details>`);
      for (const p5Mode of ['aston', 'diagram', 'fission-fusion', 'reactor']) {
        await page.click(`[data-p5-mode="${p5Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`phys5-sim-${p5Mode}`);
        if (p5Mode === 'aston') {
          await page.click('[data-p5-nuc="235"]');
          await page.waitForTimeout(100);
          await inspectDom('phys5-sim-aston-u235');
          await page.click('[data-p5-nuc="56"]');
        } else if (p5Mode === 'diagram') {
          await page.click('[data-p5-rx="fission"]');
          await page.waitForTimeout(100);
          await inspectDom('phys5-sim-diag-fission');
          await page.click('[data-p5-rx="fusion"]');
        } else if (p5Mode === 'fission-fusion') {
          await page.click('[data-p5-type="fusion"]');
          await page.waitForTimeout(100);
          await inspectDom('phys5-sim-fusion');
          await page.click('[data-p5-type="fission"]');
        } else if (p5Mode === 'reactor') {
          await page.click('[data-p5-eta="toggle"]');
          await page.waitForTimeout(100);
          await inspectDom('phys5-sim-reactor-eta');
          await page.click('[data-p5-eta="toggle"]');
        }
      }

      // Cold deep-link open chem-05 to verify c05-ax1..c05-ax2, lexique, simulator, master exam, SVGs, KaTeX & toggleAll
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/chem-05`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const chem5Open = await page.evaluate(() => {
        const sol = document.getElementById('chem5-master-solution');
        const tr = document.querySelector('[onclick*="chem5-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && axDetails.length >= 2 && axDetails.every((d) => d.open)
        );
      });
      if (!chem5Open) issues.push(`[${vp.name}] chem-05: #btnToggleAllSolutions did not expand #chem5-master-solution and all 2 axis <details>`);
      const chem5Stats = await inspectDom('lesson-chem-05');
      if (chem5Stats.katexCount < 480) issues.push(`[${vp.name}] chem-05 expected >=480 KaTeX nodes, got ${chem5Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const chem5Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('chem5-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.every((d) => !d.open));
      });
      if (!chem5Collapsed) issues.push(`[${vp.name}] chem-05: #btnToggleAllSolutions did not collapse #chem5-master-solution and axis <details>`);
      for (const c5Mode of ['ke-neutral', 'predominance', 'titration', 'k-pairs']) {
        await page.click(`[data-c5-mode="${c5Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`chem5-sim-${c5Mode}`);
        if (c5Mode === 'ke-neutral') {
          await page.click('[data-c5-ph="7.30"]');
          await page.waitForTimeout(100);
          await inspectDom('chem5-sim-ke-730');
          await page.click('[data-c5-ph="6.80"]');
        } else if (c5Mode === 'predominance') {
          await page.click('[data-c5-pair="2"]');
          await page.waitForTimeout(100);
          await inspectDom('chem5-sim-predom-nh4');
          await page.click('[data-c5-pair="1"]');
        } else if (c5Mode === 'titration') {
          await page.click('[data-c5-titr="weak-base"]');
          await page.click('[data-c5-ind="cycle"]');
          await page.waitForTimeout(100);
          await inspectDom('chem5-sim-titration-base');
          await page.click('[data-c5-titr="weak-acid"]');
        } else if (c5Mode === 'k-pairs') {
          await page.click('[data-c5-rx="1"]');
          await page.waitForTimeout(100);
          await inspectDom('chem5-sim-kpairs-lim');
          await page.click('[data-c5-rx="0"]');
        }
      }

      // Cold deep-link open math-06 to verify m06-ax1..m06-ax3, lexique, simulator, master exam, SVGs, KaTeX & toggleAll
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/math-06`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const math6Open = await page.evaluate(() => {
        const sol = document.getElementById('math6-master-solution');
        const tr = document.querySelector('[onclick*="math6-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && axDetails.length >= 3 && axDetails.every((d) => d.open)
        );
      });
      if (!math6Open) issues.push(`[${vp.name}] math-06: #btnToggleAllSolutions did not expand #math6-master-solution and all 3 axis <details>`);
      const math6Stats = await inspectDom('lesson-math-06');
      if (math6Stats.katexCount < 620) issues.push(`[${vp.name}] math-06 expected >=620 KaTeX nodes, got ${math6Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const math6Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('math6-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.every((d) => !d.open));
      });
      if (!math6Collapsed) issues.push(`[${vp.name}] math-06: #btnToggleAllSolutions did not collapse #math6-master-solution and axis <details>`);
      for (const m6Mode of ['alg-conj', 'trig-polar', 'loci-angles', 'tri-cocyc']) {
        await page.click(`[data-m6-mode="${m6Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`math6-sim-${m6Mode}`);
        if (m6Mode === 'alg-conj') {
          await page.click('[data-m6-im="-3"]');
          await page.waitForTimeout(100);
          await inspectDom('math6-sim-alg-im3');
          await page.click('[data-m6-im="2"]');
        } else if (m6Mode === 'trig-polar') {
          await page.click('[data-m6-n="3"]');
          await page.waitForTimeout(100);
          await inspectDom('math6-sim-trig-n3');
          await page.click('[data-m6-n="2"]');
        } else if (m6Mode === 'loci-angles') {
          await page.click('[data-m6-loc="mediatrice"]');
          await page.waitForTimeout(100);
          await inspectDom('math6-sim-loci-med');
          await page.click('[data-m6-loc="circle"]');
        } else if (m6Mode === 'tri-cocyc') {
          await page.click('[data-m6-geo="cocyclic"]');
          await page.waitForTimeout(100);
          await inspectDom('math6-sim-tri-cocyc');
          await page.click('[data-m6-geo="equilateral"]');
        }
      }

      // Cold deep-link open phys-06 to verify p06-ax1..p06-ax3, lexique, simulator, master exam, SVGs, KaTeX & toggleAll
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/phys-06`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const phys6Open = await page.evaluate(() => {
        const sol = document.getElementById('phys6-master-solution');
        const tr = document.querySelector('[onclick*="phys6-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && axDetails.length >= 3 && axDetails.every((d) => d.open)
        );
      });
      if (!phys6Open) issues.push(`[${vp.name}] phys-06: #btnToggleAllSolutions did not expand #phys6-master-solution and all 3 axis <details>`);
      const phys6Stats = await inspectDom('lesson-phys-06');
      if (phys6Stats.katexCount < 650) issues.push(`[${vp.name}] phys-06 expected >=650 KaTeX nodes, got ${phys6Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const phys6Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('phys6-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.every((d) => !d.open));
      });
      if (!phys6Collapsed) issues.push(`[${vp.name}] phys-06: #btnToggleAllSolutions did not collapse #phys6-master-solution and axis <details>`);
      for (const p6Mode of ['step-rc', 'tau-dim', 'ideal-assoc', 'energy-rc']) {
        await page.click(`[data-p6-mode="${p6Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`phys6-sim-${p6Mode}`);
        if (p6Mode === 'step-rc') {
          await page.click('[data-p6-step="init-u0"]');
          await page.waitForTimeout(100);
          await inspectDom('phys6-sim-step-init');
          await page.click('[data-p6-step="charge"]');
        } else if (p6Mode === 'tau-dim') {
          await page.click('[data-p6-tautype="discharge"]');
          await page.click('[data-p6-e="cycle"]');
          await page.waitForTimeout(100);
          await inspectDom('phys6-sim-tau-dis');
          await page.click('[data-p6-tautype="charge"]');
        } else if (p6Mode === 'ideal-assoc') {
          await page.click('[data-p6-assoc="series"]');
          await page.waitForTimeout(100);
          await inspectDom('phys6-sim-assoc-ser');
          await page.click('[data-p6-assoc="ideal"]');
        } else if (p6Mode === 'energy-rc') {
          await page.click('[data-p6-en="discharge-e"]');
          await page.waitForTimeout(100);
          await inspectDom('phys6-sim-en-dis');
          await page.click('[data-p6-en="charge-bil"]');
        }
      }

      // Cold deep-link open chem-06 to verify c06-ax1, lexique, simulator, master exam, SVGs, KaTeX & toggleAll
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/chem-06`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const chem6Open = await page.evaluate(() => {
        const sol = document.getElementById('chem6-master-solution');
        const tr = document.querySelector('[onclick*="chem6-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && axDetails.length >= 1 && axDetails.every((d) => d.open)
        );
      });
      if (!chem6Open) issues.push(`[${vp.name}] chem-06: #btnToggleAllSolutions did not expand #chem6-master-solution and axis <details>`);
      const chem6Stats = await inspectDom('lesson-chem-06');
      if (chem6Stats.katexCount < 300) issues.push(`[${vp.name}] chem-06 expected >=300 KaTeX nodes, got ${chem6Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const chem6Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('chem6-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.every((d) => !d.open));
      });
      if (!chem6Collapsed) issues.push(`[${vp.name}] chem-06: #btnToggleAllSolutions did not collapse #chem6-master-solution and axis <details>`);
      for (const c6Mode of ['criterion', 'acid-base', 'dilution-solid', 'mix-eq']) {
        await page.click(`[data-c6-mode="${c6Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`chem6-sim-${c6Mode}`);
        if (c6Mode === 'criterion') {
          await page.click('[data-c6-log="1.4"]');
          await page.waitForTimeout(100);
          await inspectDom('chem6-sim-crit-inv');
          await page.click('[data-c6-log="-1.5"]');
        } else if (c6Mode === 'acid-base') {
          await page.click('[data-c6-ab="direct"]');
          await page.waitForTimeout(100);
          await inspectDom('chem6-sim-ab-dir');
          await page.click('[data-c6-ab="inverse"]');
        } else if (c6Mode === 'dilution-solid') {
          await page.click('[data-c6-sol="absent"]');
          await page.waitForTimeout(100);
          await inspectDom('chem6-sim-sol-abs');
          await page.click('[data-c6-sol="present"]');
        } else if (c6Mode === 'mix-eq') {
          await page.click('[data-c6-sn="inverse"]');
          await page.waitForTimeout(100);
          await inspectDom('chem6-sim-sn-inv');
          await page.click('[data-c6-sn="direct"]');
        }
      }

      // Cold deep-link open math-07 to verify m07-ax1..m07-ax2, lexique, simulator, master exam, SVGs, KaTeX & toggleAll
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/math-07`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const math7Open = await page.evaluate(() => {
        const sol = document.getElementById('math7-master-solution');
        const tr = document.querySelector('[onclick*="math7-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && axDetails.length >= 2 && axDetails.every((d) => d.open)
        );
      });
      if (!math7Open) issues.push(`[${vp.name}] math-07: #btnToggleAllSolutions did not expand #math7-master-solution and all 2 axis <details>`);
      const math7Stats = await inspectDom('lesson-math-07');
      if (math7Stats.katexCount < 500) issues.push(`[${vp.name}] math-07 expected >=500 KaTeX nodes, got ${math7Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const math7Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('math7-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.every((d) => !d.open));
      });
      if (!math7Collapsed) issues.push(`[${vp.name}] math-07: #btnToggleAllSolutions did not collapse #math7-master-solution and axis <details>`);
      for (const m7Mode of ['exp-explore', 'limits', 'base-a', 'study-mixed']) {
        await page.click(`[data-m7-mode="${m7Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`math7-sim-${m7Mode}`);
        if (m7Mode === 'exp-explore') {
          await page.click('[data-m7-cmp="tangent"]');
          await page.waitForTimeout(100);
          await inspectDom('math7-sim-exp-tan');
          await page.click('[data-m7-cmp="sym"]');
        } else if (m7Mode === 'limits') {
          await page.click('[data-m7-lim="neg"]');
          await page.waitForTimeout(100);
          await inspectDom('math7-sim-lim-neg');
          await page.click('[data-m7-lim="zero"]');
          await page.waitForTimeout(100);
          await inspectDom('math7-sim-lim-zero');
          await page.click('[data-m7-lim="inf"]');
        } else if (m7Mode === 'base-a') {
          await page.click('[data-m7-base="0.5"]');
          await page.waitForTimeout(100);
          await inspectDom('math7-sim-base-half');
          await page.click('[data-m7-base="2"]');
        } else if (m7Mode === 'study-mixed') {
          await page.click('[data-m7-study="sig"]');
          await page.waitForTimeout(100);
          await inspectDom('math7-sim-study-sig');
          await page.click('[data-m7-study="exam"]');
        }
      }

      // Cold deep-link open phys-07 to verify p07-ax1 + p07-ax2, lexique, simulator, master exam, SVGs, KaTeX & toggleAll
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/phys-07`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const phys7Open = await page.evaluate(() => {
        const sol = document.getElementById('phys7-master-solution');
        const tr = document.querySelector('[onclick*="phys7-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && document.getElementById('svgCardInductorAndSquareWave')
          && document.getElementById('svgCardRLGrowthDecayAndDiode')
          && document.getElementById('svgCardExamPhys7Circuit')
          && document.getElementById('svgCardExamPhys7Curves')
          && axDetails.length === 2 && axDetails.every((d) => d.open)
        );
      });
      if (!phys7Open) issues.push(`[${vp.name}] phys-07: #btnToggleAllSolutions did not expand #phys7-master-solution and both axis <details> or SVG cards missing`);
      const phys7Stats = await inspectDom('lesson-phys-07');
      if (phys7Stats.katexCount < 550) issues.push(`[${vp.name}] phys-07 expected >=550 KaTeX nodes, got ${phys7Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const phys7Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('phys7-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.length === 2 && axDetails.every((d) => !d.open));
      });
      if (!phys7Collapsed) issues.push(`[${vp.name}] phys-07: #btnToggleAllSolutions did not collapse #phys7-master-solution and axis <details>`);
      for (const p7Mode of ['step-rl', 'tau-param', 'tri-coil', 'energy-rl']) {
        await page.click(`[data-p7-mode="${p7Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`phys7-sim-${p7Mode}`);
        if (p7Mode === 'step-rl') {
          await page.click('[data-p7-step="decay"]');
          await page.waitForTimeout(100);
          await inspectDom('phys7-sim-step-dec');
          await page.click('[data-p7-step="growth"]');
        } else if (p7Mode === 'tau-param') {
          await page.click('[data-p7-tautype="decay"]');
          await page.click('[data-p7-l="cycle"]');
          await page.click('[data-p7-e="cycle"]');
          await page.waitForTimeout(100);
          await inspectDom('phys7-sim-tau-dec');
          await page.click('[data-p7-tautype="growth"]');
        } else if (p7Mode === 'tri-coil') {
          await page.click('[data-p7-coil="ideal"]');
          await page.click('[data-p7-im="cycle"]');
          await page.waitForTimeout(100);
          await inspectDom('phys7-sim-tri-ideal');
          await page.click('[data-p7-coil="real"]');
        } else if (p7Mode === 'energy-rl') {
          await page.click('[data-p7-en="decay-e"]');
          await page.waitForTimeout(100);
          await inspectDom('phys7-sim-en-dec');
          await page.click('[data-p7-en="growth-e"]');
        }
      }

      // Cold deep-link open chem-07 to verify c07-ax1 + c07-ax2, lexique, simulator, master exam, SVGs, KaTeX & toggleAll
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/chem-07`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const chem7Open = await page.evaluate(() => {
        const sol = document.getElementById('chem7-master-solution');
        const tr = document.querySelector('[onclick*="chem7-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && document.getElementById('svgCardGalvanicPileSchematic')
          && document.getElementById('svgCardPileQuantitativeTimeline')
          && document.getElementById('svgCardExamChem7Cell')
          && document.getElementById('svgCardExamChem7Graph')
          && axDetails.length === 2 && axDetails.every((d) => d.open)
        );
      });
      if (!chem7Open) issues.push(`[${vp.name}] chem-07: #btnToggleAllSolutions did not expand #chem7-master-solution and both axis <details> or SVG cards missing`);
      const chem7Stats = await inspectDom('lesson-chem-07');
      if (chem7Stats.katexCount < 450) issues.push(`[${vp.name}] chem-07 expected >=450 KaTeX nodes, got ${chem7Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const chem7Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('chem7-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.length === 2 && axDetails.every((d) => !d.open));
      });
      if (!chem7Collapsed) issues.push(`[${vp.name}] chem-07: #btnToggleAllSolutions did not collapse #chem7-master-solution and axis <details>`);
      for (const c7Mode of ['polarity', 'salt-bridge', 'faraday', 'limit-q']) {
        await page.click(`[data-c7-mode="${c7Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`chem7-sim-${c7Mode}`);
        if (c7Mode === 'polarity') {
          await page.click('[data-c7-cell="daniell"]');
          await page.waitForTimeout(100);
          await inspectDom('chem7-sim-daniell');
          await page.click('[data-c7-cell="reversible"]');
        } else if (c7Mode === 'faraday') {
          await page.click('[data-c7-far="z6"]');
          await page.waitForTimeout(100);
          await inspectDom('chem7-sim-far-z6');
          await page.click('[data-c7-far="z2"]');
        } else if (c7Mode === 'limit-q') {
          await page.click('[data-c7-lim="metal"]');
          await page.waitForTimeout(100);
          await inspectDom('chem7-sim-lim-metal');
          await page.click('[data-c7-lim="ion"]');
        }
      }

      // Cold deep-link open math-08 to verify m08-ax1..m08-ax3, lexique, simulator, master exam, SVGs, KaTeX & toggleAll
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/math-08`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const math8Open = await page.evaluate(() => {
        const sol = document.getElementById('math8-master-solution');
        const tr = document.querySelector('[onclick*="math8-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && document.getElementById('svgCardEulerCircleAndFactoring')
          && document.getElementById('svgCardQuadraticRootsSymmetry')
          && document.getElementById('svgCardComplexTransforms')
          && document.getElementById('svgCardExamMath8Square')
          && document.getElementById('svgCardExamMath8Geom')
          && axDetails.length === 3 && axDetails.every((d) => d.open)
        );
      });
      if (!math8Open) issues.push(`[${vp.name}] math-08: #btnToggleAllSolutions did not expand #math8-master-solution and all 3 axis <details> or SVG cards missing`);
      const math8Stats = await inspectDom('lesson-math-08');
      if (math8Stats.katexCount < 600) issues.push(`[${vp.name}] math-08 expected >=600 KaTeX nodes, got ${math8Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const math8Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('math8-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.length === 3 && axDetails.every((d) => !d.open));
      });
      if (!math8Collapsed) issues.push(`[${vp.name}] math-08: #btnToggleAllSolutions did not collapse #math8-master-solution and axis <details>`);
      for (const m8Mode of ['euler-half', 'moivre-lin', 'roots-eq', 'transforms']) {
        await page.click(`[data-m8-mode="${m8Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`math8-sim-${m8Mode}`);
        if (m8Mode === 'euler-half') {
          await page.click('[data-m8-eul="minus"]');
          await page.waitForTimeout(100);
          await inspectDom('math8-sim-eul-minus');
          await page.click('[data-m8-eul="plus"]');
        } else if (m8Mode === 'moivre-lin') {
          await page.click('[data-m8-trig="cs23"]');
          await page.waitForTimeout(100);
          await inspectDom('math8-sim-trig-cs23');
          await page.click('[data-m8-trig="cos3"]');
        } else if (m8Mode === 'roots-eq') {
          await page.click('[data-m8-eq="param"]');
          await page.waitForTimeout(100);
          await inspectDom('math8-sim-eq-param');
          await page.click('[data-m8-eq="conj"]');
        } else if (m8Mode === 'transforms') {
          await page.click('[data-m8-tr="hom"]');
          await page.waitForTimeout(100);
          await inspectDom('math8-sim-tr-hom');
          await page.click('[data-m8-tr="rot"]');
        }
      }

      // Cold deep-link open phys-08 to verify p08-ax1..ax3, lexique, simulator, master exam, SVGs, KaTeX & toggleAll
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/phys-08`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const phys8Open = await page.evaluate(() => {
        const sol = document.getElementById('phys8-master-solution');
        const tr = document.querySelector('[onclick*="phys8-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && document.getElementById('svgCardRLCRegimesAndSetup')
          && document.getElementById('svgCardIdealLCWavesAndEnergy')
          && document.getElementById('svgCardRLCEnergyAndMaintenance')
          && document.getElementById('svgCardExamPhys8Circuit')
          && document.getElementById('svgCardExamPhys8Curves')
          && axDetails.length === 3 && axDetails.every((d) => d.open)
        );
      });
      if (!phys8Open) issues.push(`[${vp.name}] phys-08: #btnToggleAllSolutions did not expand #phys8-master-solution and all 3 axis <details> or SVG cards missing`);
      const phys8Stats = await inspectDom('lesson-phys-08');
      if (phys8Stats.katexCount < 780) issues.push(`[${vp.name}] phys-08 expected >=780 KaTeX nodes, got ${phys8Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const phys8Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('phys8-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.length === 3 && axDetails.every((d) => !d.open));
      });
      if (!phys8Collapsed) issues.push(`[${vp.name}] phys-08: #btnToggleAllSolutions did not collapse #phys8-master-solution and axis <details>`);
      for (const p8Mode of ['regimes-rlc', 'ideal-lc', 'energy-rlc', 'entretien']) {
        await page.click(`[data-p8-mode="${p8Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`phys8-sim-${p8Mode}`);
        if (p8Mode === 'regimes-rlc') {
          await page.click('[data-p8-rt="200"]');
          await page.waitForTimeout(100);
          await inspectDom('phys8-sim-crit');
          await page.click('[data-p8-rt="45"]');
        } else if (p8Mode === 'ideal-lc') {
          await page.click('[data-p8-ic="pure"]');
          await page.waitForTimeout(100);
          await inspectDom('phys8-sim-ic-pure');
          await page.click('[data-p8-ic="nonzero"]');
        } else if (p8Mode === 'energy-rlc') {
          await page.click('[data-p8-enkind="lc"]');
          await page.waitForTimeout(100);
          await inspectDom('phys8-sim-en-lc');
          await page.click('[data-p8-enkind="rlc"]');
        } else if (p8Mode === 'entretien') {
          await page.click('[data-p8-k="62"]');
          await page.waitForTimeout(100);
          await inspectDom('phys8-sim-ent-sat');
          await page.click('[data-p8-k="50"]');
        }
      }

      // Cold deep-link open chem-08 to verify c08-ax1 + c08-ax2, lexique, simulator, master exam, SVGs, KaTeX & toggleAll
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/chem-08`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const chem8Open = await page.evaluate(() => {
        const sol = document.getElementById('chem8-master-solution');
        const tr = document.querySelector('[onclick*="chem8-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && document.getElementById('svgCardElectrolyzerPolarityAndFlow')
          && document.getElementById('svgCardElectrolysisQuantitativeApps')
          && document.getElementById('svgCardExamChem8Cell')
          && document.getElementById('svgCardExamChem8Graph')
          && axDetails.length === 2 && axDetails.every((d) => d.open)
        );
      });
      if (!chem8Open) issues.push(`[${vp.name}] chem-08: #btnToggleAllSolutions did not expand #chem8-master-solution and both axis <details> or SVG cards missing`);
      const chem8Stats = await inspectDom('lesson-chem-08');
      if (chem8Stats.katexCount < 440) issues.push(`[${vp.name}] chem-08 expected >=440 KaTeX nodes, got ${chem8Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const chem8Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('chem8-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.length === 2 && axDetails.every((d) => !d.open));
      });
      if (!chem8Collapsed) issues.push(`[${vp.name}] chem-08: #btnToggleAllSolutions did not collapse #chem8-master-solution and axis <details>`);
      for (const c8Mode of ['cell-electrolyzer', 'galvano', 'water-gas', 'accumulator']) {
        await page.click(`[data-c8-mode="${c8Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`chem8-sim-${c8Mode}`);
        if (c8Mode === 'cell-electrolyzer') {
          await page.click('[data-c8-sol="nacl"]');
          await page.click('[data-c8-pol="flip"]');
          await page.waitForTimeout(100);
          await inspectDom('chem8-sim-nacl-flip');
          await page.click('[data-c8-sol="cubr2"]');
        } else if (c8Mode === 'galvano') {
          await page.click('[data-c8-metal="cu"]');
          await page.waitForTimeout(100);
          await inspectDom('chem8-sim-galv-cu');
          await page.click('[data-c8-metal="ag"]');
        } else if (c8Mode === 'water-gas') {
          await page.click('[data-c8-wdt="5000"]');
          await page.waitForTimeout(100);
          await inspectDom('chem8-sim-water-5k');
          await page.click('[data-c8-wdt="2500"]');
        } else if (c8Mode === 'accumulator') {
          await page.click('[data-c8-acc="discharge"]');
          await page.waitForTimeout(100);
          await inspectDom('chem8-sim-acc-dis');
          await page.click('[data-c8-acc="recharge"]');
        }
      }

      // Cold deep-link open math-09 to verify m09-ax1 + m09-ax2, lexique, simulator, master exam, SVGs, KaTeX & details toggleAll
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/math-09`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const math9Open = await page.evaluate(() => {
        const sol = document.getElementById('math9-master-solution');
        const tr = document.querySelector('[onclick*="math9-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && document.getElementById('svgCardFirstOrderODEFamily')
          && document.getElementById('svgCardSecondOrderODERegimes')
          && document.getElementById('svgCardExamMath9Order1')
          && document.getElementById('svgCardExamMath9Regimes')
          && axDetails.length === 2 && axDetails.every((d) => d.open)
        );
      });
      if (!math9Open) issues.push(`[${vp.name}] math-09: #btnToggleAllSolutions did not expand #math9-master-solution and both axis <details> or SVG cards missing`);
      const math9Stats = await inspectDom('lesson-math-09');
      if (math9Stats.katexCount < 560) issues.push(`[${vp.name}] math-09 expected >=560 KaTeX nodes, got ${math9Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const math9Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('math9-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.length === 2 && axDetails.every((d) => !d.open));
      });
      if (!math9Collapsed) issues.push(`[${vp.name}] math-09: #btnToggleAllSolutions did not collapse #math9-master-solution and axis <details>`);
      for (const m9Mode of ['order1', 'char-delta', 'ivp-2nd', 'reducible']) {
        await page.click(`[data-m9-mode="${m9Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`math9-sim-${m9Mode}`);
        if (m9Mode === 'order1') {
          await page.click('[data-m9-o1="two"]');
          await page.waitForTimeout(100);
          await inspectDom('math9-sim-o1-two');
          await page.click('[data-m9-o1="neg"]');
        } else if (m9Mode === 'char-delta') {
          await page.click('[data-m9-d="zero"]');
          await page.waitForTimeout(100);
          await inspectDom('math9-sim-d-zero');
          await page.click('[data-m9-d="pure"]');
          await page.waitForTimeout(100);
          await inspectDom('math9-sim-d-pure');
          await page.click('[data-m9-d="neg"]');
        } else if (m9Mode === 'ivp-2nd') {
          await page.click('[data-m9-ivp="undamped"]');
          await page.click('[data-m9-y0="-1"]');
          await page.waitForTimeout(100);
          await inspectDom('math9-sim-ivp-undamped');
          await page.click('[data-m9-ivp="damped"]');
        } else if (m9Mode === 'reducible') {
          await page.click('[data-m9-red="deriv"]');
          await page.waitForTimeout(100);
          await inspectDom('math9-sim-red-deriv');
          await page.click('[data-m9-red="affine"]');
        }
      }

      // Cold deep-link open phys-09 to verify p09-ax1 + p09-ax2, lexique, simulator, master exam, SVGs, KaTeX & details toggleAll
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/phys-09`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const phys9Open = await page.evaluate(() => {
        const sol = document.getElementById('phys9-master-solution');
        const tr = document.querySelector('[onclick*="phys9-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && document.getElementById('svgCardAMModulationAndTrapezoid')
          && document.getElementById('svgCardAMDemodulationChain')
          && document.getElementById('svgCardExamPhys9Waveform')
          && document.getElementById('svgCardExamPhys9Receiver')
          && axDetails.length === 2 && axDetails.every((d) => d.open)
        );
      });
      if (!phys9Open) issues.push(`[${vp.name}] phys-09: #btnToggleAllSolutions did not expand #phys9-master-solution and both axis <details> or SVG cards missing`);
      const phys9Stats = await inspectDom('lesson-phys-09');
      if (phys9Stats.katexCount < 470) issues.push(`[${vp.name}] phys-09 expected >=470 KaTeX nodes, got ${phys9Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const phys9Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('phys9-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.length === 2 && axDetails.every((d) => !d.open));
      });
      if (!phys9Collapsed) issues.push(`[${vp.name}] phys-09: #btnToggleAllSolutions did not collapse #phys9-master-solution and axis <details>`);
      for (const p9Mode of ['am-wave', 'trapezoid', 'demod-rc', 'radio-stages']) {
        await page.click(`[data-p9-mode="${p9Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`phys9-sim-${p9Mode}`);
        if (p9Mode === 'am-wave') {
          await page.click('[data-p9-am="over"]');
          await page.waitForTimeout(100);
          await inspectDom('phys9-sim-am-over');
          await page.click('[data-p9-am="good"]');
        } else if (p9Mode === 'trapezoid') {
          await page.click('[data-p9-view="spec"]');
          await page.waitForTimeout(100);
          await inspectDom('phys9-sim-spec');
          await page.click('[data-p9-view="trap"]');
        } else if (p9Mode === 'demod-rc') {
          await page.click('[data-p9-tau="slow"]');
          await page.waitForTimeout(100);
          await inspectDom('phys9-sim-tau-slow');
          await page.click('[data-p9-tau="good"]');
        } else if (p9Mode === 'radio-stages') {
          await page.click('[data-p9-stage="hp"]');
          await page.waitForTimeout(100);
          await inspectDom('phys9-sim-stage-hp');
          await page.click('[data-p9-stage="lc"]');
        }
      }

      // Cold deep-link open chem-09 to verify c09-ax1 + c09-ax2, lexique, simulator, master exam, SVGs, KaTeX & details toggleAll
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/chem-09`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const chem9Open = await page.evaluate(() => {
        const sol = document.getElementById('chem9-master-solution');
        const tr = document.querySelector('[onclick*="chem9-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && document.getElementById('svgCardOrganicGroupsAndEsterNomenclature')
          && document.getElementById('svgCardEsterificationKineticsAndEquilibrium')
          && document.getElementById('svgCardExamChem9Flasks')
          && document.getElementById('svgCardExamChem9Curve')
          && axDetails.length === 2 && axDetails.every((d) => d.open)
        );
      });
      if (!chem9Open) issues.push(`[${vp.name}] chem-09: #btnToggleAllSolutions did not expand #chem9-master-solution and both axis <details> or SVG cards missing`);
      const chem9Stats = await inspectDom('lesson-chem-09');
      if (chem9Stats.katexCount < 410) issues.push(`[${vp.name}] chem-09 expected >=410 KaTeX nodes, got ${chem9Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const chem9Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('chem9-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.length === 2 && axDetails.every((d) => !d.open));
      });
      if (!chem9Collapsed) issues.push(`[${vp.name}] chem-09: #btnToggleAllSolutions did not collapse #chem9-master-solution and axis <details>`);
      for (const c9Mode of ['kinetics', 'yield-shift', 'alcohol-class', 'qri-mixture']) {
        await page.click(`[data-c9-mode="${c9Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`chem9-sim-${c9Mode}`);
        if (c9Mode === 'kinetics') {
          await page.click('[data-c9-cond="std"]');
          await page.waitForTimeout(100);
          await inspectDom('chem9-sim-cond-std');
          await page.click('[data-c9-cond="cat"]');
        } else if (c9Mode === 'yield-shift') {
          await page.click('[data-c9-shift="water"]');
          await page.waitForTimeout(100);
          await inspectDom('chem9-sim-shift-water');
          await page.click('[data-c9-shift="alcohol"]');
        } else if (c9Mode === 'alcohol-class') {
          await page.click('[data-c9-cls="3"]');
          await page.click('[data-c9-dir="hyd"]');
          await page.waitForTimeout(100);
          await inspectDom('chem9-sim-cls3-hyd');
          await page.click('[data-c9-cls="1"]');
          await page.click('[data-c9-dir="est"]');
        }
      }

      // Cold deep-link open math-10 to verify m10-ax1..m10-ax3, lexique, simulator, master exam, SVGs, KaTeX & details toggleAll
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/math-10`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const math10Open = await page.evaluate(() => {
        const sol = document.getElementById('math10-master-solution');
        const tr = document.querySelector('[onclick*="math10-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && document.getElementById('svgCardIntegralSignedAreaAndMeanValue')
          && document.getElementById('svgCardIPPAlpeStrategyTree')
          && document.getElementById('svgCardAreaBetweenCurvesAndSolidRevolution')
          && document.getElementById('svgCardExamMath10IPP')
          && document.getElementById('svgCardExamMath10AreaVol')
          && axDetails.length === 3 && axDetails.every((d) => d.open)
        );
      });
      if (!math10Open) issues.push(`[${vp.name}] math-10: #btnToggleAllSolutions did not expand #math10-master-solution and all 3 axis <details> or SVG cards missing`);
      const math10Stats = await inspectDom('lesson-math-10');
      if (math10Stats.katexCount < 660) issues.push(`[${vp.name}] math-10 expected >=660 KaTeX nodes, got ${math10Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const math10Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('math10-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.length === 3 && axDetails.every((d) => !d.open));
      });
      if (!math10Collapsed) issues.push(`[${vp.name}] math-10: #btnToggleAllSolutions did not collapse #math10-master-solution and axis <details>`);
      for (const m10Mode of ['signed-area', 'mean-value', 'between-curves', 'revolution']) {
        await page.click(`[data-m10-mode="${m10Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`math10-sim-${m10Mode}`);
        if (m10Mode === 'signed-area') {
          await page.click('[data-m10-f="poly"]');
          await page.waitForTimeout(100);
          await inspectDom('math10-sim-poly');
          await page.click('[data-m10-f="sin"]');
        } else if (m10Mode === 'mean-value') {
          await page.click('[data-m10-mv="log"]');
          await page.waitForTimeout(100);
          await inspectDom('math10-sim-mv-log');
          await page.click('[data-m10-mv="wave"]');
        } else if (m10Mode === 'between-curves') {
          await page.click('[data-m10-uv="trig"]');
          await page.waitForTimeout(100);
          await inspectDom('math10-sim-uv-trig');
          await page.click('[data-m10-uv="xexp"]');
        } else if (m10Mode === 'revolution') {
          await page.click('[data-m10-rev="root"]');
          await page.waitForTimeout(100);
          await inspectDom('math10-sim-rev-root');
          await page.click('[data-m10-rev="cone"]');
        }
      }

      // Cold deep-link open phys-10 to verify p10-ax1 + p10-ax2, lexique, simulator, master exam, SVGs, KaTeX & details toggleAll
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/phys-10`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const phys10Open = await page.evaluate(() => {
        const sol = document.getElementById('phys10-master-solution');
        const tr = document.querySelector('[onclick*="phys10-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && document.getElementById('svgCardCartesianVsFrenetKinematics')
          && document.getElementById('svgCardInclinedPlaneForcesProjection')
          && document.getElementById('svgCardExamPhys10TwoStage')
          && document.getElementById('svgCardExamPhys10VtGraph')
          && axDetails.length === 2 && axDetails.every((d) => d.open)
        );
      });
      if (!phys10Open) issues.push(`[${vp.name}] phys-10: #btnToggleAllSolutions did not expand #phys10-master-solution and both axis <details> or SVG cards missing`);
      const phys10Stats = await inspectDom('lesson-phys-10');
      if (phys10Stats.katexCount < 485) issues.push(`[${vp.name}] phys-10 expected >=485 KaTeX nodes, got ${phys10Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const phys10Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('phys10-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.length === 2 && axDetails.every((d) => !d.open));
      });
      if (!phys10Collapsed) issues.push(`[${vp.name}] phys-10: #btnToggleAllSolutions did not collapse #phys10-master-solution and axis <details>`);
      for (const p10Mode of ['frenet-motion', 'dot-sign', 'inclined-plane', 'pulley-couple']) {
        await page.click(`[data-p10-mode="${p10Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`phys10-sim-${p10Mode}`);
        if (p10Mode === 'frenet-motion') {
          await page.click('[data-p10-fr="circ-uni"]');
          await page.waitForTimeout(100);
          await inspectDom('phys10-sim-fr-uni');
          await page.click('[data-p10-fr="circ-acc"]');
        } else if (p10Mode === 'dot-sign') {
          await page.click('[data-p10-dot="brake"]');
          await page.waitForTimeout(100);
          await inspectDom('phys10-sim-dot-brake');
          await page.click('[data-p10-dot="bounce"]');
        } else if (p10Mode === 'inclined-plane') {
          await page.click('[data-p10-inc="up"]');
          await page.waitForTimeout(100);
          await inspectDom('phys10-sim-inc-up');
          await page.click('[data-p10-inc="down"]');
        } else if (p10Mode === 'pulley-couple') {
          await page.click('[data-p10-sys="heavy"]');
          await page.waitForTimeout(100);
          await inspectDom('phys10-sim-sys-heavy');
          await page.click('[data-p10-sys="std"]');
        }
      }

      // Cold deep-link open chem-10 to verify c10-ax1 + c10-ax2, lexique, simulator, master exam, SVGs, KaTeX & details toggleAll
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/chem-10`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const chem10Open = await page.evaluate(() => {
        const sol = document.getElementById('chem10-master-solution');
        const tr = document.querySelector('[onclick*="chem10-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && document.getElementById('svgCardRefluxVsAnhydrideReaction')
          && document.getElementById('svgCardSaponificationAndSoapMicelle')
          && document.getElementById('svgCardExamChem10DistillationSetup')
          && document.getElementById('svgCardExamChem10CondGraph')
          && axDetails.length === 2 && axDetails.every((d) => d.open)
        );
      });
      if (!chem10Open) issues.push(`[${vp.name}] chem-10: #btnToggleAllSolutions did not expand #chem10-master-solution and both axis <details> or SVG cards missing`);
      const chem10Stats = await inspectDom('lesson-chem-10');
      if (chem10Stats.katexCount < 415) issues.push(`[${vp.name}] chem-10 expected >=415 KaTeX nodes, got ${chem10Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const chem10Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('chem10-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.length === 2 && axDetails.every((d) => !d.open));
      });
      if (!chem10Collapsed) issues.push(`[${vp.name}] chem-10: #btnToggleAllSolutions did not collapse #chem10-master-solution and axis <details>`);
      for (const c10Mode of ['anhydride', 'yield-calc', 'saponification', 'micelle']) {
        await page.click(`[data-c10-mode="${c10Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`chem10-sim-${c10Mode}`);
        if (c10Mode === 'anhydride') {
          await page.click('[data-c10-cond="std-acid"]');
          await page.waitForTimeout(100);
          await inspectDom('chem10-sim-cond-std');
          await page.click('[data-c10-cond="anhydride"]');
        } else if (c10Mode === 'yield-calc') {
          await page.click('[data-c10-mix="stoech"]');
          await page.waitForTimeout(100);
          await inspectDom('chem10-sim-mix-stoech');
          await page.click('[data-c10-mix="alc-lim"]');
        } else if (c10Mode === 'saponification') {
          await page.click('[data-c10-sap="cond"]');
          await page.waitForTimeout(100);
          await inspectDom('chem10-sim-sap-cond');
          await page.click('[data-c10-sap="triester"]');
        } else if (c10Mode === 'micelle') {
          await page.click('[data-c10-med="eau-dure"]');
          await page.waitForTimeout(100);
          await inspectDom('chem10-sim-med-dure');
          await page.click('[data-c10-med="eau-pure"]');
        }
      }

      // Cold deep-link open math-11 to verify m11-ax1..ax3, lexique, simulator, master exam, SVGs, KaTeX & details toggleAll
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/math-11`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const math11Open = await page.evaluate(() => {
        const sol = document.getElementById('math11-master-solution');
        const tr = document.querySelector('[onclick*="math11-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && document.getElementById('svgCardDotProductPlaneAndDistance')
          && document.getElementById('svgCardSpherePlaneLinePositions')
          && document.getElementById('svgCardCrossProductAreaAndPointLineDist')
          && document.getElementById('svgCardExamMath11SphereCross')
          && document.getElementById('svgCardExamMath11Pyramid')
          && axDetails.length === 3 && axDetails.every((d) => d.open)
        );
      });
      if (!math11Open) issues.push(`[${vp.name}] math-11: #btnToggleAllSolutions did not expand #math11-master-solution and all 3 axis <details> or SVG cards missing`);
      const math11Stats = await inspectDom('lesson-math-11');
      if (math11Stats.katexCount < 740) issues.push(`[${vp.name}] math-11 expected >=740 KaTeX nodes, got ${math11Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const math11Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('math11-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.length === 3 && axDetails.every((d) => !d.open));
      });
      if (!math11Collapsed) issues.push(`[${vp.name}] math-11: #btnToggleAllSolutions did not collapse #math11-master-solution and axis <details>`);
      for (const m11Mode of ['plane-dist', 'sphere-plane', 'cross-area', 'line-sphere']) {
        await page.click(`[data-m11-mode="${m11Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`math11-sim-${m11Mode}`);
        if (m11Mode === 'plane-dist') {
          await page.click('[data-m11-om="org"]');
          await page.waitForTimeout(100);
          await inspectDom('math11-sim-om-org');
          await page.click('[data-m11-om="std"]');
        } else if (m11Mode === 'sphere-plane') {
          await page.click('[data-m11-rad="3"]');
          await page.waitForTimeout(100);
          await inspectDom('math11-sim-rad-3');
          await page.click('[data-m11-rad="5"]');
        } else if (m11Mode === 'cross-area') {
          await page.click('[data-m11-cr="med"]');
          await page.waitForTimeout(100);
          await inspectDom('math11-sim-cr-med');
          await page.click('[data-m11-cr="pvec"]');
        } else if (m11Mode === 'line-sphere') {
          await page.click('[data-m11-lsr="2"]');
          await page.waitForTimeout(100);
          await inspectDom('math11-sim-lsr-2');
          await page.click('[data-m11-lsr="3"]');
        }
      }

      // Cold deep-link open phys-11 to verify p11-ax1 + p11-ax2, lexique, simulator, master exam, SVGs, KaTeX & details toggleAll
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/phys-11`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const phys11Open = await page.evaluate(() => {
        const sol = document.getElementById('phys11-master-solution');
        const tr = document.querySelector('[onclick*="phys11-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && document.getElementById('svgCardFluidFallForcesAndVtEuler')
          && document.getElementById('svgCardVerticalFreeFallUpVsDown')
          && document.getElementById('svgCardExamPhys11FluidVt')
          && document.getElementById('svgCardExamPhys11FreeFallPz')
          && axDetails.length === 2 && axDetails.every((d) => d.open)
        );
      });
      if (!phys11Open) issues.push(`[${vp.name}] phys-11: #btnToggleAllSolutions did not expand #phys11-master-solution and both axis <details> or SVG cards missing`);
      const phys11Stats = await inspectDom('lesson-phys-11');
      if (phys11Stats.katexCount < 580) issues.push(`[${vp.name}] phys-11 expected >=580 KaTeX nodes, got ${phys11Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const phys11Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('phys11-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.length === 2 && axDetails.every((d) => !d.open));
      });
      if (!phys11Collapsed) issues.push(`[${vp.name}] phys-11: #btnToggleAllSolutions did not collapse #phys11-master-solution and axis <details>`);
      for (const p11Mode of ['fluid-fall', 'n1-vs-n2', 'euler-step', 'free-fall']) {
        await page.click(`[data-p11-mode="${p11Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`phys11-sim-${p11Mode}`);
        if (p11Mode === 'fluid-fall') {
          await page.click('[data-p11-fluid="water"]');
          await page.waitForTimeout(100);
          await inspectDom('phys11-sim-fluid-water');
          await page.click('[data-p11-fluid="oil"]');
        } else if (p11Mode === 'n1-vs-n2') {
          await page.click('[data-p11-mod="lin"]');
          await page.waitForTimeout(100);
          await inspectDom('phys11-sim-mod-lin');
          await page.click('[data-p11-mod="both"]');
        } else if (p11Mode === 'euler-step') {
          await page.click('[data-p11-dt="coarse"]');
          await page.waitForTimeout(100);
          await inspectDom('phys11-sim-dt-coarse');
          await page.click('[data-p11-dt="med"]');
        } else if (p11Mode === 'free-fall') {
          await page.click('[data-p11-ff="up0"]');
          await page.waitForTimeout(100);
          await inspectDom('phys11-sim-ff-up0');
          await page.click('[data-p11-ff="vac"]');
        }
      }

      // Cold deep-link open math-12 to verify m12-ax1..ax3, lexique, simulator, master exam, SVGs, KaTeX & details toggleAll
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/math-12`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const math12Open = await page.evaluate(() => {
        const sol = document.getElementById('math12-master-solution');
        const tr = document.querySelector('[onclick*="math12-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && document.getElementById('svgCardCombinatoricsThreeTirages')
          && document.getElementById('svgCardConditionalTreeAndIndependence')
          && document.getElementById('svgCardRandomVariableAndBinomial')
          && document.getElementById('svgCardExamMath12Tree')
          && document.getElementById('svgCardExamMath12VarBar')
          && axDetails.length === 3 && axDetails.every((d) => d.open)
        );
      });
      if (!math12Open) issues.push(`[${vp.name}] math-12: #btnToggleAllSolutions did not expand #math12-master-solution and all 3 axis <details> or SVG cards missing`);
      const math12Stats = await inspectDom('lesson-math-12');
      if (math12Stats.katexCount < 620) issues.push(`[${vp.name}] math-12 expected >=620 KaTeX nodes, got ${math12Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const math12Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('math12-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.length === 3 && axDetails.every((d) => !d.open));
      });
      if (!math12Collapsed) issues.push(`[${vp.name}] math-12: #btnToggleAllSolutions did not collapse #math12-master-solution and axis <details>`);
      for (const m12Mode of ['tirages', 'cond-tree', 'va-stats', 'binomial']) {
        await page.click(`[data-m12-mode="${m12Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`math12-sim-${m12Mode}`);
        if (m12Mode === 'tirages') {
          await page.click('[data-m12-draw="sans"]');
          await page.waitForTimeout(100);
          await inspectDom('math12-sim-draw-sans');
          await page.click('[data-m12-draw="sim"]');
        } else if (m12Mode === 'cond-tree') {
          await page.click('[data-m12-tree="diag"]');
          await page.waitForTimeout(100);
          await inspectDom('math12-sim-tree-diag');
          await page.click('[data-m12-tree="urns"]');
        } else if (m12Mode === 'va-stats') {
          await page.click('[data-m12-law="dice"]');
          await page.waitForTimeout(100);
          await inspectDom('math12-sim-law-dice');
          await page.click('[data-m12-law="urn"]');
        } else if (m12Mode === 'binomial') {
          await page.click('[data-m12-n="six"]');
          await page.waitForTimeout(100);
          await inspectDom('math12-sim-n-six');
          await page.click('[data-m12-n="four"]');
        }
      }

      // Cold deep-link open phys-12 to verify p12-ax1..ax3, lexique, simulator, master exam, SVGs, KaTeX & details toggleAll
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/phys-12`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const phys12Open = await page.evaluate(() => {
        const sol = document.getElementById('phys12-master-solution');
        const tr = document.querySelector('[onclick*="phys12-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && document.getElementById('svgCardProjectileTrajectoryAndApex')
          && document.getElementById('svgCardKeplerAndCircularSatellite')
          && document.getElementById('svgCardLorentzCircularAndDeflection')
          && document.getElementById('svgCardExamPhys12Proj')
          && document.getElementById('svgCardExamPhys12Lorentz')
          && axDetails.length === 3 && axDetails.every((d) => d.open)
        );
      });
      if (!phys12Open) issues.push(`[${vp.name}] phys-12: #btnToggleAllSolutions did not expand #phys12-master-solution and all 3 axis <details> or SVG cards missing`);
      const phys12Stats = await inspectDom('lesson-phys-12');
      if (phys12Stats.katexCount < 630) issues.push(`[${vp.name}] phys-12 expected >=630 KaTeX nodes, got ${phys12Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const phys12Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('phys12-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.length === 3 && axDetails.every((d) => !d.open));
      });
      if (!phys12Collapsed) issues.push(`[${vp.name}] phys-12: #btnToggleAllSolutions did not collapse #phys12-master-solution and axis <details>`);
      for (const p12Mode of ['projectile', 'kepler-orbit', 'lorentz-circle', 'mag-deflect']) {
        await page.click(`[data-p12-mode="${p12Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`phys12-sim-${p12Mode}`);
        if (p12Mode === 'projectile') {
          await page.click('[data-p12-proj="vlow"]');
          await page.waitForTimeout(100);
          await inspectDom('phys12-sim-proj-vlow');
          await page.click('[data-p12-proj="vmid"]');
        } else if (p12Mode === 'kepler-orbit') {
          await page.click('[data-p12-orb="leo"]');
          await page.waitForTimeout(100);
          await inspectDom('phys12-sim-orb-leo');
          await page.click('[data-p12-orb="geo"]');
        } else if (p12Mode === 'lorentz-circle') {
          await page.click('[data-p12-part="elec"]');
          await page.waitForTimeout(100);
          await inspectDom('phys12-sim-part-elec');
          await page.click('[data-p12-part="prot"]');
        } else if (p12Mode === 'mag-deflect') {
          await page.click('[data-p12-iso="li"]');
          await page.waitForTimeout(100);
          await inspectDom('phys12-sim-iso-li');
          await page.click('[data-p12-iso="cl"]');
        }
      }

      // Cold deep-link open phys-13 to verify p13-ax1..ax2, lexique, simulator, master exam, SVGs, KaTeX & details toggleAll
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/phys-13`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const phys13Open = await page.evaluate(() => {
        const sol = document.getElementById('phys13-master-solution');
        const tr = document.querySelector('[onclick*="phys13-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && document.getElementById('svgCardP13Ax1Kinematics')
          && document.getElementById('svgCardP13Ax2CoupledRFD')
          && document.getElementById('svgCardExamPhys13ThetaDotGraph')
          && document.getElementById('svgCardExamPhys13InclinedPulley')
          && axDetails.length === 2 && axDetails.every((d) => d.open)
        );
      });
      if (!phys13Open) issues.push(`[${vp.name}] phys-13: #btnToggleAllSolutions did not expand #phys13-master-solution and all 2 axis <details> or SVG cards missing`);
      const phys13Stats = await inspectDom('lesson-phys-13');
      if (phys13Stats.katexCount < 600) issues.push(`[${vp.name}] phys-13 expected >=600 KaTeX nodes, got ${phys13Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const phys13Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('phys13-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.length === 2 && axDetails.every((d) => !d.open));
      });
      if (!phys13Collapsed) issues.push(`[${vp.name}] phys-13: #btnToggleAllSolutions did not collapse #phys13-master-solution and axis <details>`);
      for (const p13Mode of ['frenet-kin', 'rfd-torque', 'coupled-drop', 'atwood-real']) {
        await page.click(`[data-p13-mode="${p13Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`phys13-sim-${p13Mode}`);
        if (p13Mode === 'frenet-kin') {
          await page.click('[data-p13-kin="brake"]');
          await page.waitForTimeout(100);
          await inspectDom('phys13-sim-kin-brake');
          await page.click('[data-p13-kin="accel"]');
        } else if (p13Mode === 'rfd-torque') {
          await page.click('[data-p13-inert="heavy"]');
          await page.waitForTimeout(100);
          await inspectDom('phys13-sim-inert-heavy');
          await page.click('[data-p13-inert="med"]');
        } else if (p13Mode === 'coupled-drop') {
          await page.click('[data-p13-pul="fly"]');
          await page.waitForTimeout(100);
          await inspectDom('phys13-sim-pul-fly');
          await page.click('[data-p13-pul="std"]');
        } else if (p13Mode === 'atwood-real') {
          await page.click('[data-p13-atw="ideal"]');
          await page.waitForTimeout(100);
          await inspectDom('phys13-sim-atw-ideal');
          await page.click('[data-p13-atw="real"]');
        }
      }

      // Cold deep-link open phys-14 to verify p14-ax1..ax3, lexique, simulator, master exam, SVGs, KaTeX & details toggleAll
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/phys-14`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const phys14Open = await page.evaluate(() => {
        const sol = document.getElementById('phys14-master-solution');
        const tr = document.querySelector('[onclick*="phys14-master-solution"]');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && tr && tr.getAttribute('aria-expanded') === 'true'
          && document.getElementById('svgCardP14Ax1ElasticPendulum')
          && document.getElementById('svgCardP14Ax2TorsionAndPesant')
          && document.getElementById('svgCardP14Ax3DampingAndResonance')
          && document.getElementById('svgCardExamPhys14SpringCurve')
          && document.getElementById('svgCardExamPhys14PesantHoop')
          && axDetails.length === 3 && axDetails.every((d) => d.open)
        );
      });
      if (!phys14Open) issues.push(`[${vp.name}] phys-14: #btnToggleAllSolutions did not expand #phys14-master-solution and all 3 axis <details> or SVG cards missing`);
      const phys14Stats = await inspectDom('lesson-phys-14');
      if (phys14Stats.katexCount < 660) issues.push(`[${vp.name}] phys-14 expected >=660 KaTeX nodes, got ${phys14Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const phys14Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('phys14-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.length === 3 && axDetails.every((d) => !d.open));
      });
      if (!phys14Collapsed) issues.push(`[${vp.name}] phys-14: #btnToggleAllSolutions did not collapse #phys14-master-solution and axis <details>`);
      for (const p14Mode of ['elastic-osc', 'torsion-pesant', 'damping-types', 'resonance']) {
        await page.click(`[data-p14-mode="${p14Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`phys14-sim-${p14Mode}`);
        if (p14Mode === 'elastic-osc') {
          await page.click('[data-p14-cfg="vert"]');
          await page.waitForTimeout(100);
          await inspectDom('phys14-sim-cfg-vert');
          await page.click('[data-p14-cfg="incline"]');
        } else if (p14Mode === 'torsion-pesant') {
          await page.click('[data-p14-pend="torsion"]');
          await page.waitForTimeout(100);
          await inspectDom('phys14-sim-pend-torsion');
          await page.click('[data-p14-pend="pesant"]');
        } else if (p14Mode === 'damping-types') {
          await page.click('[data-p14-damp="solid_dry"]');
          await page.waitForTimeout(100);
          await inspectDom('phys14-sim-damp-solid');
          await page.click('[data-p14-damp="fluid_weak"]');
        } else if (p14Mode === 'resonance') {
          await page.click('[data-p14-res="strong"]');
          await page.waitForTimeout(100);
          await inspectDom('phys14-sim-res-strong');
          await page.click('[data-p14-res="weak"]');
        }
      }

      // Cold deep-link open phys-15 to verify p15-ax1..ax2, Lexique, #phys15-master-solution, 4 sim modes, SVGs & KaTeX
      await page.goto('about:blank');
      await page.goto(`${url}#/lesson/phys-15`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(250);
      const phys15Open = await page.evaluate(() => {
        const sol = document.getElementById('phys15-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(
          sol && !sol.classList.contains('hidden')
          && document.getElementById('svgCardP15Ax1ElasticEnergy')
          && document.getElementById('svgCardP15Ax2AngularEnergy')
          && document.getElementById('svgCardExamPhys15SpringEnergy')
          && document.getElementById('svgCardExamPhys15TorsionPlot')
          && axDetails.length === 2 && axDetails.every((d) => d.open)
        );
      });
      if (!phys15Open) issues.push(`[${vp.name}] phys-15: #btnToggleAllSolutions did not expand #phys15-master-solution and all 2 axis <details> or SVG cards missing`);
      const phys15Stats = await inspectDom('lesson-phys-15');
      if (phys15Stats.katexCount < 500) issues.push(`[${vp.name}] phys-15 expected >=500 KaTeX nodes, got ${phys15Stats.katexCount}`);
      await page.click('#btnToggleAllSolutions');
      await page.waitForTimeout(100);
      const phys15Collapsed = await page.evaluate(() => {
        const sol = document.getElementById('phys15-master-solution');
        const axDetails = Array.from(document.querySelectorAll('#lessonAxesContainer details'));
        return Boolean(sol && sol.classList.contains('hidden') && axDetails.length === 2 && axDetails.every((d) => !d.open));
      });
      if (!phys15Collapsed) issues.push(`[${vp.name}] phys-15: #btnToggleAllSolutions did not collapse #phys15-master-solution and axis <details>`);
      for (const p15Mode of ['elastic-parabola', 'damped-work', 'torsion-energy', 'pesant-barrier']) {
        await page.click(`[data-p15-mode="${p15Mode}"]`);
        await page.waitForTimeout(150);
        await inspectDom(`phys15-sim-${p15Mode}`);
        if (p15Mode === 'elastic-parabola') {
          await page.click('[data-p15-setup="vert"]');
          await page.waitForTimeout(100);
          await inspectDom('phys15-sim-setup-vert');
          await page.click('[data-p15-setup="incline"]');
        } else if (p15Mode === 'damped-work') {
          await page.click('[data-p15-fric="strong"]');
          await page.waitForTimeout(100);
          await inspectDom('phys15-sim-fric-strong');
          await page.click('[data-p15-fric="light"]');
        } else if (p15Mode === 'torsion-energy') {
          await page.click('[data-p15-tors="braked"]');
          await page.waitForTimeout(100);
          await inspectDom('phys15-sim-tors-braked');
          await page.click('[data-p15-tors="work"]');
        } else if (p15Mode === 'pesant-barrier') {
          await page.click('[data-p15-pesant="rotate"]');
          await page.waitForTimeout(100);
          await inspectDom('phys15-sim-pesant-rotate');
          await page.click('[data-p15-pesant="large"]');
        }
      }

      if (consoleErrors.length) issues.push(`[${vp.name}] console errors: ${JSON.stringify(consoleErrors)}`);
      if (pageErrors.length) issues.push(`[${vp.name}] page errors: ${JSON.stringify(pageErrors)}`);
      if (failedRequests.length) issues.push(`[${vp.name}] failed local requests: ${JSON.stringify(failedRequests)}`);

      await page.close();
      console.log(`Browser audit [${vp.name}] finished in ${((Date.now() - vpStartMs) / 1000).toFixed(1)}s.`);
    }

    // Strict Offline file:// verification (network disabled)
    const offlineCtx = await browser.newContext({ offline: true, viewport: { width: 1440, height: 900 } });
    const offlinePage = await offlineCtx.newPage();
    const offlineErrors = [];
    offlinePage.on('pageerror', (e) => offlineErrors.push(e.message));
    offlinePage.on('console', (m) => { if (m.type() === 'error') offlineErrors.push(m.text()); });
    offlinePage.on('requestfailed', (r) => offlineErrors.push(`${r.url()} -> ${r.failure()?.errorText || 'failed'}`));

    const fileUrl = `file://${path.join(HUB_DIR, 'index.html')}#/lesson/math-01`;
    await offlinePage.goto(fileUrl, { waitUntil: 'load' });
    await offlinePage.waitForTimeout(1000);
    const offlineRes = await offlinePage.evaluate(() => {
      const cat = document.getElementById('catalogView');
      return {
        katexCount: document.querySelectorAll('.katex').length,
        katexErrors: document.querySelectorAll('.katex-error').length,
        catalogHidden: cat ? window.getComputedStyle(cat).display === 'none' : false,
        hasCairoFont: (window.getComputedStyle(document.body).fontFamily || '').includes('Cairo')
      };
    });
    if (offlineRes.katexCount < 1500) issues.push(`[offline file://] math-01 expected >=1500 KaTeX nodes, got ${offlineRes.katexCount}`);
    if (offlineRes.katexErrors > 0) issues.push(`[offline file://] ${offlineRes.katexErrors} KaTeX errors`);
    if (!offlineRes.catalogHidden) issues.push(`[offline file://] #catalogView was not hidden (Tailwind offline failure)`);
    if (!offlineRes.hasCairoFont) issues.push(`[offline file://] Cairo font missing`);
    if (offlineErrors.length > 0) issues.push(`[offline file://] errors: ${JSON.stringify(offlineErrors)}`);
    await offlineCtx.close();
  } finally {
    await browser.close();
    if (typeof server.closeAllConnections === 'function') server.closeAllConnections();
    server.close();
  }

  return issues;
}

(async () => {
  const staticRes = runStaticAudit();
  console.log(`Static audit: ${staticRes.totalLessons} lessons, ${staticRes.totalAxes} axes (${staticRes.completedAxes} completed), ${staticRes.jsFilesChecked} JS files checked.`);
  if (staticRes.errors.length > 0) {
    console.error('STATIC AUDIT FAILED:');
    for (const e of staticRes.errors) console.error('  -', e);
    process.exit(1);
  }
  console.log('Static audit PASSED with 0 errors.');

  if (process.argv.includes('--browser')) {
    const browserIssues = await runBrowserAudit();
    if (browserIssues.length > 0) {
      console.error('BROWSER AUDIT FAILED:');
      for (const e of browserIssues) console.error('  -', e);
      process.exit(1);
    }
    console.log('Browser audit (desktop 1440px + mobile 375px) PASSED with 0 errors.');
  }
})();
