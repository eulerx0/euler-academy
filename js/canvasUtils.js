/**
 * Euler Academy — Shared Canvas 2D Coordinate & Plotting Primitives
 * Reusable across Math & Physics interactive visual laboratories.
 */
(function (global) {
  'use strict';

  function createPlane(width, height, opts) {
    const originX = opts.originX;
    const originY = opts.originY;
    const scaleX = opts.scaleX != null ? opts.scaleX : opts.scale;
    const scaleY = opts.scaleY != null ? opts.scaleY : opts.scale;
    return {
      W: width,
      H: height,
      originX,
      originY,
      scaleX,
      scaleY,
      toPxX: (x) => originX + x * scaleX,
      toPxY: (y) => originY - y * scaleY
    };
  }

  function drawGrid(ctx, plane, opts = {}) {
    const xMin = opts.xMin != null ? opts.xMin : -1;
    const xMax = opts.xMax != null ? opts.xMax : 6;
    const xStep = opts.xStep || 1;
    const yMin = opts.yMin != null ? opts.yMin : xMin;
    const yMax = opts.yMax != null ? opts.yMax : xMax;
    const yStep = opts.yStep || 1;

    ctx.save();
    ctx.strokeStyle = opts.color || '#111827';
    ctx.lineWidth = opts.lineWidth || 1;
    for (let x = xMin; x <= xMax + 1e-9; x += xStep) {
      const px = plane.toPxX(x);
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, plane.H);
      ctx.stroke();
    }
    for (let y = yMin; y <= yMax + 1e-9; y += yStep) {
      const py = plane.toPxY(y);
      ctx.beginPath();
      ctx.moveTo(0, py);
      ctx.lineTo(plane.W, py);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawAxes(ctx, plane, opts = {}) {
    ctx.save();
    ctx.strokeStyle = opts.color || '#334155';
    ctx.lineWidth = opts.lineWidth || 1.8;
    ctx.beginPath();
    ctx.moveTo(0, plane.originY);
    ctx.lineTo(plane.W, plane.originY);
    ctx.moveTo(plane.originX, 0);
    ctx.lineTo(plane.originX, plane.H);
    ctx.stroke();
    ctx.restore();
  }

  function plotCurve(ctx, plane, fn, xMin, xMax, opts = {}) {
    const step = opts.step || 0.02;
    ctx.save();
    ctx.strokeStyle = opts.color || '#22d3ee';
    ctx.lineWidth = opts.lineWidth || 3;
    if (opts.dash) ctx.setLineDash(opts.dash);
    ctx.beginPath();
    let started = false;
    for (let x = xMin; x <= xMax + step * 0.25; x += step) {
      const clampedX = Math.min(x, xMax);
      const y = fn(clampedX);
      if (!Number.isFinite(y)) {
        started = false;
        continue;
      }
      const px = plane.toPxX(clampedX);
      const py = plane.toPxY(y);
      if (!started) {
        ctx.moveTo(px, py);
        started = true;
      } else {
        ctx.lineTo(px, py);
      }
    }
    ctx.stroke();
    ctx.restore();
  }

  function plotInverseCurve(ctx, plane, fn, xMin, xMax, opts = {}) {
    const step = opts.step || 0.02;
    ctx.save();
    ctx.strokeStyle = opts.color || '#fbbf24';
    ctx.lineWidth = opts.lineWidth || 3;
    ctx.beginPath();
    let started = false;
    for (let x = xMin; x <= xMax + step * 0.25; x += step) {
      const clampedX = Math.min(x, xMax);
      const y = fn(clampedX);
      if (!Number.isFinite(y)) {
        started = false;
        continue;
      }
      const px = plane.toPxX(y);
      const py = plane.toPxY(clampedX);
      if (!started) {
        ctx.moveTo(px, py);
        started = true;
      } else {
        ctx.lineTo(px, py);
      }
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawLine(ctx, plane, x1, y1, x2, y2, opts = {}) {
    ctx.save();
    ctx.strokeStyle = opts.color || '#64748b';
    ctx.lineWidth = opts.lineWidth || 1.5;
    if (opts.dash) ctx.setLineDash(opts.dash);
    ctx.beginPath();
    ctx.moveTo(plane.toPxX(x1), plane.toPxY(y1));
    ctx.lineTo(plane.toPxX(x2), plane.toPxY(y2));
    ctx.stroke();
    ctx.restore();
  }

  function drawProjections(ctx, plane, x, y, opts = {}) {
    ctx.save();
    ctx.strokeStyle = opts.color || '#64748b';
    ctx.lineWidth = opts.lineWidth || 1.4;
    ctx.setLineDash(opts.dash || [4, 4]);
    ctx.beginPath();
    ctx.moveTo(plane.toPxX(x), plane.originY);
    ctx.lineTo(plane.toPxX(x), plane.toPxY(y));
    ctx.lineTo(plane.originX, plane.toPxY(y));
    ctx.stroke();
    ctx.restore();
  }

  function drawPoint(ctx, plane, x, y, opts = {}) {
    const px = plane.toPxX(x);
    const py = plane.toPxY(y);
    const r = opts.radius != null ? opts.radius : 6;
    ctx.save();
    ctx.fillStyle = opts.fill || '#34d399';
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
    if (opts.stroke !== false) {
      ctx.strokeStyle = opts.stroke || '#ffffff';
      ctx.lineWidth = opts.strokeWidth != null ? opts.strokeWidth : 2;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawHalfTangentArrow(ctx, plane, x1, y1, x2, y2, color) {
    const p1x = plane.toPxX(x1);
    const p1y = plane.toPxY(y1);
    const p2x = plane.toPxX(x2);
    const p2y = plane.toPxY(y2);
    const angle = Math.atan2(p2y - p1y, p2x - p1x);
    const headLen = 10;

    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(p1x, p1y);
    ctx.lineTo(p2x, p2y);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(p2x, p2y);
    ctx.lineTo(p2x - headLen * Math.cos(angle - Math.PI / 6), p2y - headLen * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(p2x - headLen * Math.cos(angle + Math.PI / 6), p2y - headLen * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  const canvasStates = new WeakMap();

  function parseFontSpec(fontStr) {
    const raw = String(fontStr || 'bold 11px monospace');
    const sizeMatch = raw.match(/(\d+(?:\.\d+)?)px/i);
    const pxSize = sizeMatch ? parseFloat(sizeMatch[1]) : 11;
    const isBold = /\b(bold|700|800|900)\b/i.test(raw);
    const isRtlText = /Cairo/i.test(raw);
    return { pxSize, isBold, isRtlText };
  }

  function renderSegmentedMath(el, rawText, texOverride) {
    const katexApi = global.katex;
    const key = texOverride ? `T:${texOverride}` : `M:${rawText}`;
    if (el.dataset.eulerCanvasKey === key && el.childNodes.length > 0) return;
    el.textContent = '';

    if (texOverride && katexApi && typeof katexApi.render === 'function') {
      try {
        katexApi.render(texOverride, el, { throwOnError: false, displayMode: false });
        el.dataset.eulerCanvasKey = key;
        return;
      } catch (_) {}
    }

    const parts = String(rawText).split(/(\$\$[^$]+\$\$|\$[^$\n]+\$)/g);
    for (const part of parts) {
      if (!part) continue;
      if ((part.startsWith('$$') && part.endsWith('$$') && part.length > 4) ||
          (part.startsWith('$') && part.endsWith('$') && part.length > 2)) {
        const isDisp = part.startsWith('$$');
        const tex = isDisp ? part.slice(2, -2) : part.slice(1, -1);
        const span = document.createElement('span');
        if (katexApi && typeof katexApi.render === 'function') {
          try {
            katexApi.render(tex, span, { throwOnError: false, displayMode: false });
          } catch (_) {
            span.textContent = tex;
          }
        } else {
          span.textContent = tex;
        }
        el.appendChild(span);
      } else {
        const txtSpan = document.createElement('span');
        txtSpan.textContent = part;
        el.appendChild(txtSpan);
      }
    }
    el.dataset.eulerCanvasKey = key;
  }

  function getCanvasOverlayState(ctx) {
    const canvas = ctx && ctx.canvas;
    if (!canvas || !canvas.parentElement) return null;
    let st = canvasStates.get(canvas);
    if (!st) {
      let stage = canvas.parentElement;
      if (!stage.classList.contains('euler-canvas-stage')) {
        stage = document.createElement('div');
        stage.className = 'euler-canvas-stage';
        canvas.parentElement.insertBefore(stage, canvas);
        stage.appendChild(canvas);
      }
      let overlay = stage.querySelector(':scope > .euler-canvas-overlay');
      if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'euler-canvas-overlay';
        stage.appendChild(overlay);
      }
      st = {
        canvas,
        overlay,
        pool: [],
        slot: 0,
        flushScheduled: false,
        hooked: false
      };
      canvasStates.set(canvas, st);

      if (!st.hooked) {
        st.hooked = true;
        const origClear = ctx.clearRect.bind(ctx);
        const origFill = ctx.fillRect.bind(ctx);
        const maybeReset = (x, y, w, h) => {
          if (x <= 1 && y <= 1 && w >= canvas.width - 2 && h >= canvas.height - 2) {
            beginFrame(ctx);
          }
        };
        ctx.clearRect = function (x, y, w, h) {
          maybeReset(x, y, w, h);
          return origClear(x, y, w, h);
        };
        ctx.fillRect = function (x, y, w, h) {
          maybeReset(x, y, w, h);
          return origFill(x, y, w, h);
        };
      }
    }
    return st;
  }

  function scheduleOverlayPrune(st) {
    if (st.flushScheduled) return;
    st.flushScheduled = true;
    const prune = () => {
      st.flushScheduled = false;
      for (let i = st.slot; i < st.pool.length; i++) {
        st.pool[i].style.display = 'none';
      }
    };
    if (typeof global.queueMicrotask === 'function') {
      global.queueMicrotask(prune);
    } else {
      Promise.resolve().then(prune);
    }
  }

  function beginFrame(ctx) {
    const canvas = ctx && ctx.canvas;
    if (!canvas) return;
    const st = canvasStates.get(canvas);
    if (!st) return;
    st.slot = 0;
    scheduleOverlayPrune(st);
  }

  function drawLabel(ctx, text, pxX, pxY, opts = {}) {
    const rawStr = String(text == null ? '' : text);
    const hasTex = Boolean(opts.tex) || (!opts.rawCanvas && /\$(?!\{)/.test(rawStr));
    if (hasTex && global.katex && typeof global.katex.render === 'function') {
      const st = getCanvasOverlayState(ctx);
      if (st && st.canvas.width > 0 && st.canvas.height > 0) {
        const idx = st.slot++;
        let node = st.pool[idx];
        if (!node) {
          node = document.createElement('div');
          node.className = 'euler-canvas-lbl';
          st.overlay.appendChild(node);
          st.pool.push(node);
        }
        const { pxSize, isBold } = parseFontSpec(opts.font);
        const align = opts.align || ctx.textAlign || 'left';
        const baseline = opts.baseline || ctx.textBaseline || 'alphabetic';
        const tx = align === 'center' ? '-50%' : (align === 'right' || align === 'end' ? '-100%' : '0%');
        const ty = baseline === 'middle' ? '-50%' : (baseline === 'top' ? '0%' : '-82%');
        const cqw = ((pxSize / st.canvas.width) * 100).toFixed(3);

        node.style.display = 'inline-flex';
        node.style.alignItems = 'center';
        node.style.gap = '0.2em';
        node.style.left = `${((pxX / st.canvas.width) * 100).toFixed(3)}%`;
        node.style.top = `${((pxY / st.canvas.height) * 100).toFixed(3)}%`;
        node.style.transform = `translate(${tx}, ${ty})`;
        node.style.color = opts.color || '#e2e8f0';
        node.style.fontSize = `${cqw}cqw`;
        node.style.fontWeight = isBold ? '700' : '500';
        if (/[\u0600-\u06FF]/.test(rawStr) && !opts.tex) {
          node.style.direction = 'rtl';
        } else {
          node.style.direction = 'ltr';
        }
        renderSegmentedMath(node, rawStr, opts.tex);
        scheduleOverlayPrune(st);
        return;
      }
    }

    ctx.save();
    ctx.font = opts.font || 'bold 11px monospace';
    ctx.fillStyle = opts.color || '#e2e8f0';
    if (opts.align) ctx.textAlign = opts.align;
    if (opts.baseline) ctx.textBaseline = opts.baseline;
    ctx.fillText(rawStr, pxX, pxY);
    ctx.restore();
  }

  global.EulerCanvas = {
    createPlane,
    drawGrid,
    drawAxes,
    plotCurve,
    plotInverseCurve,
    drawLine,
    drawProjections,
    drawPoint,
    drawHalfTangentArrow,
    drawLabel,
    beginFrame
  };
})(window);
