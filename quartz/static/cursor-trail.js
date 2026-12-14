/* Offset cursor trail — the second plate arrives late.
 *
 * custom.scss already draws the stamp, the link swap and the caret. This
 * adds a 55% copy of the current second plate on a fixed canvas, a beat
 * behind the pointer. It settles under the real plate and disappears into
 * it, so the page at rest is unchanged. No new shape, no new ink.
 *
 * The canvas is created on the first pointer move and is skipped entirely
 * on coarse pointers and when reduced motion is requested. */
(() => {
  'use strict';

  if (window.__inkTrail) return;
  window.__inkTrail = true;

  const fine = matchMedia('(any-pointer: fine)');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (!fine.matches || !document.body) return;

  let disabled = reduce.matches;

  const INK = 0.55;
  const TAU = 38;
  const STOP = 0.2;
  const root = document.documentElement;

  const LINK = 'a, button, summary, label, select, [role="button"], .search-button, .darkmode';
  const TEXT = '.markdown-preview-view p, .markdown-preview-view li, ' +
    '.markdown-preview-view td, .markdown-preview-view blockquote, ' +
    'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]), textarea';

  let canvas = null;
  let ctx = null;
  let dpr = 1;
  let viewW = 0;
  let viewH = 0;
  let colors = { magenta: '#ef2e8b', blue: '#0057b8' };
  let target = { x: 0, y: 0, w: 12, h: 12, color: colors.magenta };
  let plate = { x: 0, y: 0, w: 12, h: 12, visible: false };
  let dirty = { x: 0, y: 0, w: 0, h: 0 };
  let raf = 0;
  let last = 0;

  function readColors() {
    const cs = getComputedStyle(root);
    colors.magenta = cs.getPropertyValue('--tertiary').trim() || '#ef2e8b';
    colors.blue = cs.getPropertyValue('--secondary').trim() || '#0057b8';
  }

  function ensure() {
    if (canvas && document.body.contains(canvas)) return;
    canvas = document.createElement('canvas');
    canvas.className = 'ink-trail';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText =
      'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483646';
    document.body.appendChild(canvas);
    ctx = canvas.getContext('2d');
    dirty = { x: 0, y: 0, w: 0, h: 0 };
    viewW = 0;
    viewH = 0;
    readColors();
    resize();
  }

  function resize() {
    if (!canvas) return;
    const nextDpr = Math.max(1, Math.min(devicePixelRatio || 1, 2));
    /* Size the backing store from the canvas's own CSS box. innerWidth
     * includes the scrollbar, while the canvas's 100% width does not, so
     * using it here scales every point toward the left edge. */
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(1, rect.width);
    const height = Math.max(1, rect.height);
    if (width === viewW && height === viewH && nextDpr === dpr) return;
    viewW = width;
    viewH = height;
    dpr = nextDpr;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    hide();
  }

  function modeFor(el) {
    if (!el || !el.closest) return 'idle';
    if (el.closest(LINK)) return 'link';
    if (el.closest(TEXT)) return 'text';
    return 'idle';
  }

  function plateFor(mode, x, y) {
    if (mode === 'link') {
      return { x: x - 5, y: y - 5, w: 16, h: 16, color: colors.blue };
    }
    if (mode === 'text') {
      return { x: x + 0.5, y: y - 7.5, w: 2, h: 16, color: colors.magenta };
    }
    return { x: x - 3, y: y - 3, w: 12, h: 12, color: colors.magenta };
  }

  function move(event) {
    if (disabled || event.pointerType === 'touch') return;
    ensure();
    target = plateFor(modeFor(event.target), event.clientX, event.clientY);
    plate.w = target.w;
    plate.h = target.h;
    if (!plate.visible) {
      plate.x = target.x;
      plate.y = target.y;
      plate.visible = true;
    }
    start();
  }

  function start() {
    if (!plate.visible || raf) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }

  function tick(now) {
    raf = 0;
    const dt = Math.min(now - last, 48);
    last = now;
    const k = 1 - Math.exp(-dt / TAU);
    plate.x += (target.x - plate.x) * k;
    plate.y += (target.y - plate.y) * k;
    draw();
    if (Math.abs(target.x - plate.x) > STOP || Math.abs(target.y - plate.y) > STOP) {
      raf = requestAnimationFrame(tick);
    }
  }

  function draw() {
    if (!ctx) return;
    if (dirty.w) ctx.clearRect(dirty.x, dirty.y, dirty.w, dirty.h);
    dirty = { x: 0, y: 0, w: 0, h: 0 };
    if (!plate.visible) return;

    const x = Math.round(plate.x);
    const y = Math.round(plate.y);
    ctx.globalAlpha = INK;
    ctx.fillStyle = target.color;
    ctx.fillRect(x, y, plate.w, plate.h);
    ctx.globalAlpha = 1;
    dirty = { x: x - 2, y: y - 2, w: plate.w + 4, h: plate.h + 4 };
  }

  function hide() {
    plate.visible = false;
    if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
    if (ctx && dirty.w) {
      ctx.clearRect(dirty.x, dirty.y, dirty.w, dirty.h);
      dirty = { x: 0, y: 0, w: 0, h: 0 };
    }
  }

  reduce.addEventListener?.('change', (event) => {
    disabled = event.matches;
    if (disabled) hide();
  });
  window.addEventListener('pointermove', move, { passive: true });
  window.addEventListener('resize', resize, { passive: true });
  new ResizeObserver(resize).observe(root);
  window.addEventListener('blur', hide);
  document.documentElement.addEventListener('pointerleave', hide);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) hide();
  });
  new MutationObserver(() => {
    if (canvas) readColors();
  }).observe(root, { attributes: true, attributeFilter: ['saved-theme'] });
})();