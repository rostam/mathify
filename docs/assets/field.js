// The front page: two families of circles that always cross at right angles. Both yellow dots can be moved.
(() => {
  const el = document.querySelector('[data-field]'); if (!el) return;
  const cv = el.querySelector('canvas'), c = cv.getContext('2d'), dots = [...el.querySelectorAll('button')], still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let W = 0, H = 0, P, moved = false, held = null, flow = 0, vis = false, raf = 0, last = 0;
  const place = () => { if (!moved) P = W < 800 ? [[.24, .73], [.74, .82]] : W < 1250 ? [[.74, .24], [.86, .64]] : [[.58, .34], [.83, .66]]; dots.forEach((d, i) => { d.style.left = P[i][0] * W + 'px'; d.style.top = P[i][1] * H + 'px'; }); };
  const circle = (x, y, r) => { if (r > 4e4 || !(r > .5)) return; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); };
  function draw() {
    if (!W) return; const d = Math.min(devicePixelRatio || 1, 2); c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H);
    const [a, b] = P.map(([x, y]) => [x * W, y * H]), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, N = 14, s = Math.PI / N;
    c.lineWidth = 1.6; c.strokeStyle = '#EE9DBD'; // circles through both dots
    for (let j = 0; j < N; j++) { const t = (j + .5) * s, h = l / 2 / Math.tan(t); circle((a[0] + b[0]) / 2 - dy / l * h, (a[1] + b[1]) / 2 + dx / l * h, l / 2 / Math.sin(t)); }
    c.strokeStyle = '#8197F1'; // points whose distances to the dots have a fixed ratio
    for (let m = -20; m <= 20; m++) { const k = Math.exp((m + flow) * s), q = k * k; if (Math.abs(1 - q) < 1e-3) continue; circle((a[0] - q * b[0]) / (1 - q), (a[1] - q * b[1]) / (1 - q), l * k / Math.abs(1 - q)); }
  }
  const size = () => { W = cv.clientWidth; H = cv.clientHeight; const d = Math.min(devicePixelRatio || 1, 2); cv.width = W * d; cv.height = H * d; place(); draw(); };
  const put = (i, x, y) => { moved = true; P[i] = [Math.max(.03, Math.min(.97, x)), Math.max(.05, Math.min(.95, y))]; if (Math.hypot((P[0][0] - P[1][0]) * W, (P[0][1] - P[1][1]) * H) < 24) P[i][0] += 24 / W; place(); draw(); };
  dots.forEach((d, i) => {
    d.onpointerdown = e => { held = i; d.setPointerCapture(e.pointerId); };
    d.onpointermove = e => { if (held !== i) return; const r = cv.getBoundingClientRect(); put(i, (e.clientX - r.left) / W, (e.clientY - r.top) / H); };
    d.onpointerup = d.onpointercancel = () => { held = null; };
    d.onkeydown = e => { const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!k) return; e.preventDefault(); put(i, P[i][0] + k[0] * 14 / W, P[i][1] + k[1] * 14 / H); };
  });
  const tick = t => { raf = 0; if (!vis || still) return; flow = (flow + Math.min(t - last, 60) * .00012) % 1; last = t; draw(); raf = requestAnimationFrame(tick); };
  new ResizeObserver(size).observe(cv);
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis) raf ||= requestAnimationFrame(tick); }).observe(cv);
})();
