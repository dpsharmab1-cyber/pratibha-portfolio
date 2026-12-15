/* Iris cursor — Pratibha Devi · Portfolio 2027
   A tiny eye-of-the-site: a red pupil dot inside a ring of hand-drawn iris strokes.
   - follows the pointer with a soft lag (the ring trails the dot)
   - the strokes drift slowly, like the big pupil on the landing page
   - over anything clickable the iris DILATES (ring opens, strokes turn red, pupil shrinks)
   - on press it CONSTRICTS, like a pupil meeting light
   Only on mouse / trackpad devices; touch screens keep their normal behaviour. */
(function () {
  'use strict';
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // hand-drawn iris ring: 22 short wavy strokes around a circle
  const N = 22, R0 = 9, R1 = 15;
  let strokes = '';
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2 + (i % 2 ? .04 : -.03);
    const r0 = R0 + (i % 3) * .6, r1 = R1 - (i % 4) * .9;
    const m = (r0 + r1) / 2, b = (i % 2 ? .09 : -.09);
    const P = (r, aa) => `${(20 + Math.cos(aa) * r).toFixed(2)} ${(20 + Math.sin(aa) * r).toFixed(2)}`;
    strokes += `<path d="M${P(r0, a)}Q${P(m, a + b)} ${P(r1, a)}"/>`;
  }
  const el = document.createElement('div');
  el.className = 'icursor';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML =
    `<svg class="icursor__iris" viewBox="0 0 40 40"><g class="icursor__spin">${strokes}</g>` +
    `<circle class="icursor__limbus" cx="20" cy="20" r="16.2"/></svg>` +
    `<span class="icursor__pupil"></span><em class="icursor__label"></em>`;

  const css = document.createElement('style');
  css.textContent = `
  @media (hover: hover) and (pointer: fine) {
    html.has-icursor, html.has-icursor * { cursor: none !important; }
  }
  .icursor { position: fixed; left: 0; top: 0; z-index: 9999; pointer-events: none; }
  .icursor__iris { position: absolute; left: -22px; top: -22px; width: 44px; height: 44px; overflow: visible;
    fill: none; stroke: #8E8A83; stroke-width: 1.15; stroke-linecap: round;
    transition: transform .55s cubic-bezier(.22,1,.36,1), stroke .35s, opacity .3s; }
  .icursor__limbus { stroke: #5B5853; stroke-width: .7; opacity: .55; }
  .icursor__spin { transform-origin: 20px 20px; animation: icursorSpin 14s linear infinite; }
  .icursor__pupil { position: absolute; left: -4px; top: -4px; width: 8px; height: 8px; border-radius: 50%;
    background: #C9252C; box-shadow: 0 0 0 1px rgba(255,255,255,.6); }
  .icursor__label { position: absolute; left: 26px; top: -6px; white-space: nowrap; font: 600 10px/1 Montserrat, system-ui, sans-serif;
    letter-spacing: .24em; text-transform: uppercase; font-style: normal; color: #C9252C; opacity: 0; margin-left: -6px;
    transition: opacity .3s, margin-left .45s cubic-bezier(.22,1,.36,1); }
  .icursor.is-hover .icursor__iris { transform: scale(1.75); stroke: #C9252C; }
  .icursor.is-label .icursor__label { opacity: 1; margin-left: 0; }
  .icursor.is-down .icursor__iris { transform: scale(.72); }
  .icursor.is-hidden { opacity: 0; }
  @keyframes icursorSpin { to { transform: rotate(360deg); } }
  @media (prefers-reduced-motion: reduce) { .icursor__spin { animation: none; } }`;

  function start() {
    document.head.appendChild(css);
    document.body.appendChild(el);
    document.documentElement.classList.add('has-icursor');
    const iris = el.querySelector('.icursor__iris');
    const pupil = el.querySelector('.icursor__pupil');
    const label = el.querySelector('.icursor__label');
    let x = innerWidth / 2, y = innerHeight / 2, ix = x, iy = y, shown = false;

    addEventListener('pointermove', e => {
      x = e.clientX; y = e.clientY;
      if (!shown) { ix = x; iy = y; shown = true; el.classList.remove('is-hidden'); }
      const hit = e.target.closest && e.target.closest('a, button, [role="button"], [data-cursor], input, textarea, select, label');
      el.classList.toggle('is-hover', !!hit);
      const text = hit && hit.getAttribute('data-cursor');
      el.classList.toggle('is-label', !!text);
      if (text) label.textContent = text;
    }, { passive: true });
    addEventListener('pointerdown', () => el.classList.add('is-down'));
    addEventListener('pointerup', () => el.classList.remove('is-down'));
    document.addEventListener('pointerleave', () => { el.classList.add('is-hidden'); shown = false; });

    el.classList.add('is-hidden');
    (function loop() {
      const k = reduced ? 1 : .2;               // the iris trails the pupil a little
      ix += (x - ix) * k; iy += (y - iy) * k;
      pupil.style.transform = `translate(${x}px, ${y}px)` + (el.classList.contains('is-hover') ? ' scale(.55)' : el.classList.contains('is-down') ? ' scale(1.35)' : '');
      iris.style.translate = `${ix}px ${iy}px`;
      label.style.translate = `${ix}px ${iy}px`;
      requestAnimationFrame(loop);
    })();
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
