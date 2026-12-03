// Variable-font "pressure" headline: each letter swells in weight and width as the pointer gets close.
// Independent implementation, driven by Roboto Flex axes (wght, wdth).
export function initTextPressure(el, text) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.textContent = '';
  const spans = [...text].map((ch) => {
    const s = document.createElement('span');
    s.textContent = ch;
    s.setAttribute('aria-hidden', 'true');
    el.appendChild(s);
    return s;
  });
  const state = spans.map(() => ({ w: 100, x: 25 }));
  const mouse = { x: innerWidth / 2, y: innerHeight / 2 };
  const target = { x: mouse.x, y: mouse.y };
  let active = false;
  let t0 = performance.now();

  const fit = () => {
    const w = el.clientWidth;
    el.style.fontSize = Math.min(w / (spans.length * 0.62), 340) + 'px';
  };
  fit();
  addEventListener('resize', fit);

  addEventListener('mousemove', (e) => { target.x = e.clientX; target.y = e.clientY; active = true; });
  addEventListener('touchmove', (e) => { const t = e.touches[0]; if (t) { target.x = t.clientX; target.y = t.clientY; active = true; } }, { passive: true });

  const map = (v, a, b, c, d) => c + ((v - a) * (d - c)) / (b - a);
  const frame = (now) => {
    if (!active) {
      // idle: the virtual pointer rests near the middle of the word, so the
      // center letters stay heavy and the outer letters thin, like the reference
      const t = (now - t0) / 1000;
      const r = el.getBoundingClientRect();
      target.x = r.left + r.width * (0.5 + 0.05 * Math.sin(t * 0.5));
      target.y = r.top + r.height * 0.5;
    }
    mouse.x += (target.x - mouse.x) / 12;
    mouse.y += (target.y - mouse.y) / 12;
    const max = Math.max(el.getBoundingClientRect().width * 0.42, 160);
    spans.forEach((s, i) => {
      const r = s.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const d = Math.hypot(mouse.x - cx, mouse.y - cy);
      const k = Math.max(0, 1 - d / max);
      const wTarget = 100 + 800 * k * k;
      const xTarget = 25 + 126 * k * k;
      state[i].w += (wTarget - state[i].w) * 0.18;
      state[i].x += (xTarget - state[i].x) * 0.18;
      s.style.fontVariationSettings = `"wght" ${state[i].w.toFixed(1)}, "wdth" ${state[i].x.toFixed(1)}, "opsz" 144`;
    });
    requestAnimationFrame(frame);
  };
  if (reduce) {
    spans.forEach((s) => (s.style.fontVariationSettings = '"wght" 500, "wdth" 80, "opsz" 144'));
  } else {
    requestAnimationFrame(frame);
  }
}
