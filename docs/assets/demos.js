// The interactive figures. A lesson asks for one with `::: demo name`.
(() => {
  const C = { ink: '#1A1E40', soft: '#525884', alg: '#2340D9', geo: '#C4185D', sun: '#FFC93C', grid: '#E3E7F6', axis: '#B9C2E6' };
  const M = s => `<span class="m">${s.replace(/\^\{([^}]*)\}|\^(\S)/g, (_, a, b) => `<sup>${a ?? b}</sup>`).replace(/<[^>]+>|[a-zA-Z]/g, c => c.length > 1 ? c : `<i>${c}</i>`).replace(/-/g, '−')}</span>`;
  const fmt = (n, d = 1) => (Math.abs(n) < 5e-7 ? 0 : n).toFixed(d).replace('-', '−');
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

  const stages = [];

  /* ---------- building blocks ---------- */
  function stage(root, { half = 4, cx = 0, cy = 0, ratio = .62, grid = true, label = 'Interactive drawing' } = {}) {
    const cv = document.createElement('canvas'); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', label);
    const ctl = document.createElement('div'); ctl.className = 'controls';
    const read = document.createElement('p'); read.className = 'read'; read.setAttribute('aria-live', 'polite');
    root.append(cv, ctl, read);
    const S = { cv, ctl, c: cv.getContext('2d'), half, cx, cy, draw() {},
      say: h => { if (read.innerHTML !== h) read.innerHTML = h; },
      X: x => S.W / 2 + (x - S.cx) * S.k, Y: y => S.H / 2 - (y - S.cy) * S.k,
      ux: p => S.cx + (p - S.W / 2) / S.k, uy: p => S.cy - (p - S.H / 2) / S.k };
    S.paint = () => {
      const W = cv.clientWidth; if (!W) return;
      const dpr = Math.min(devicePixelRatio || 1, 2), H = Math.round(W * Math.max(ratio, W < 480 ? Math.min(.85, ratio * 1.3) : 0));
      cv.style.height = H + 'px'; cv.width = W * dpr; cv.height = H * dpr;
      S.c.setTransform(dpr, 0, 0, dpr, 0, 0); S.W = W; S.H = H; S.k = Math.min(W / 2 / S.half, H / 2 / (S.half * ratio));
      if (grid) drawGrid(S); S.draw(S);
    };
    new ResizeObserver(() => { if (cv.clientWidth !== S.W) S.paint(); }).observe(cv);
    stages.push(S); return S;
  }
  function drawGrid(S) {
    const { c, W, H } = S, span = S.half, st = span > 12 ? 5 : span > 1.5 ? 1 : 10 ** Math.floor(Math.log10(span));
    c.lineWidth = 1;
    for (const ax of [0, 1]) for (let i = Math.ceil((ax ? S.uy(H) : S.ux(0)) / st); i * st <= (ax ? S.uy(0) : S.ux(W)); i++) {
      c.strokeStyle = i ? C.grid : C.axis; c.beginPath();
      if (ax) { c.moveTo(0, S.Y(i * st)); c.lineTo(W, S.Y(i * st)); } else { c.moveTo(S.X(i * st), 0); c.lineTo(S.X(i * st), H); } c.stroke();
    }
  }
  function contour(S, f, step = 4) { // marching squares
    const nx = Math.ceil(S.W / step), ny = Math.ceil(S.H / step), v = [], out = [];
    const o = .137; // keeps grid points off symmetric curves
    const px = i => S.ux((i + o) * step - step), py = j => S.uy((j + o) * step - step);
    for (let j = 0; j <= ny + 2; j++) { v[j] = []; for (let i = 0; i <= nx + 2; i++) v[j][i] = f(px(i), py(j)); }
    for (let j = 0; j < ny + 2; j++) for (let i = 0; i < nx + 2; i++) {
      const a = v[j][i], b = v[j][i + 1], d = v[j + 1][i + 1], e = v[j + 1][i], x0 = px(i), x1 = px(i + 1), y0 = py(j), y1 = py(j + 1), p = [];
      const mix = (s, t, A, B) => s + (t - s) * (A / (A - B));
      if (a < 0 !== b < 0) p.push([mix(x0, x1, a, b), y0]);
      if (b < 0 !== d < 0) p.push([x1, mix(y0, y1, b, d)]);
      if (d < 0 !== e < 0) p.push([mix(x1, x0, d, e), y1]);
      if (e < 0 !== a < 0) p.push([x0, mix(y1, y0, e, a)]);
      for (let q = 0; q + 1 < p.length; q += 2) out.push([p[q], p[q + 1]]);
    }
    return out;
  }
  function strokeSegs(S, segs, col = C.geo, w = 3.5) {
    const c = S.c; c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath();
    for (const [a, b] of segs) { c.moveTo(S.X(a[0]), S.Y(a[1])); c.lineTo(S.X(b[0]), S.Y(b[1])); } c.stroke();
  }
  const curve = (S, f, col, w) => { const s = contour(S, f); strokeSegs(S, s, col, w); return s; };
  function meets(segs, g) {
    const out = [];
    for (const [a, b] of segs) {
      const u = g(...a), v = g(...b); if (u < 0 === v < 0) continue;
      const t = u / (u - v), p = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
      if (!out.some(q => Math.hypot(q[0] - p[0], q[1] - p[1]) < .03)) out.push(p);
    }
    return out;
  }
  function dot(S, x, y, r = 7, fill = C.sun, stroke = C.ink) {
    const c = S.c; c.beginPath(); c.arc(S.X(x), S.Y(y), r, 0, 7); c.fillStyle = fill; c.fill(); c.lineWidth = 2; c.strokeStyle = stroke; c.stroke();
  }
  function text(S, s, px, py, { col = C.ink, size = 15, align = 'left', weight = 500 } = {}) {
    const c = S.c; c.font = `${weight} ${size}px Familjen, sans-serif`; c.textAlign = align; c.lineWidth = 4; c.lineJoin = 'round'; c.strokeStyle = '#fff'; c.strokeText(s, px, py); c.fillStyle = col; c.fillText(s, px, py);
  }
  function through(S, a, b, col = C.ink, w = 2, dash = []) {
    const dx = b[0] - a[0], dy = b[1] - a[1], L = 400 / (Math.hypot(dx, dy) || 1), c = S.c;
    c.save(); c.setLineDash(dash); c.strokeStyle = col; c.lineWidth = w; c.beginPath();
    c.moveTo(S.X(a[0] - dx * L), S.Y(a[1] - dy * L)); c.lineTo(S.X(a[0] + dx * L), S.Y(a[1] + dy * L)); c.stroke(); c.restore();
  }
  function slider(S, name, min, max, step, val, show = v => fmt(v)) {
    const l = document.createElement('label'), o = { v: val };
    l.innerHTML = `<span>${name} <output>${show(val)}</output></span><input type="range" min="${min}" max="${max}" step="${step}" value="${val}">`;
    l.querySelector('input').oninput = e => { o.v = +e.target.value; l.querySelector('output').innerHTML = show(o.v); S.paint(); };
    S.ctl.append(l); return o;
  }
  function pick(S, names, start = 0, on) {
    const d = document.createElement('div'), o = { v: start }; d.className = 'pick';
    names.forEach((n, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.innerHTML = n; b.setAttribute('aria-pressed', i === start);
      b.onclick = () => { o.v = i;[...d.children].forEach((x, j) => x.setAttribute('aria-pressed', i === j)); on?.(i); S.paint(); };
      d.append(b);
    });
    S.ctl.append(d); return o;
  }
  function button(S, name, fn) {
    const d = document.createElement('div'); d.className = 'pick'; d.innerHTML = `<button type="button">${name}</button>`; d.firstChild.onclick = () => { fn(); S.paint(); }; S.ctl.append(d);
  }
  function draggable(S, pts, put = (p, x, y) => { p.x = x; p.y = y; }) {
    let cur = null, key = 0; const cv = S.cv; cv.classList.add('drag'); cv.tabIndex = 0;
    cv.setAttribute('aria-label', cv.getAttribute('aria-label') + '. Arrow keys move the selected point, space selects the next point.');
    const at = e => { const r = cv.getBoundingClientRect(); return [S.ux(e.clientX - r.left), S.uy(e.clientY - r.top)]; };
    cv.onpointerdown = e => { const [x, y] = at(e); cur = pts.reduce((a, b) => Math.hypot(b.x - x, b.y - y) < Math.hypot(a.x - x, a.y - y) ? b : a); key = pts.indexOf(cur); cv.setPointerCapture(e.pointerId); put(cur, x, y); S.paint(); };
    cv.onpointermove = e => { if (cur) { put(cur, ...at(e)); S.paint(); } };
    cv.onpointerup = cv.onpointercancel = () => { cur = null; };
    cv.onkeydown = e => {
      if (e.key === ' ') { key = (key + 1) % pts.length; e.preventDefault(); return; }
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!d) return;
      e.preventDefault(); const p = pts[key], h = S.half / 40; put(p, p.x + d[0] * h, p.y + d[1] * h); S.paint();
    };
  }
  function orbit(S, yaw = .6, pitch = .35) {
    const o = { yaw, pitch }, cv = S.cv; cv.classList.add('drag'); cv.tabIndex = 0; let at = null;
    o.p = ([x, y, z]) => { // z is up; returns drawing coordinates plus depth
      const a = x * Math.cos(o.yaw) - y * Math.sin(o.yaw), b = x * Math.sin(o.yaw) + y * Math.cos(o.yaw);
      return [a, z * Math.cos(o.pitch) + b * Math.sin(o.pitch), z * Math.sin(o.pitch) - b * Math.cos(o.pitch)];
    };
    o.path = (pts, col, w = 2, dash = []) => { const c = S.c; c.save(); c.setLineDash(dash); c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; c.beginPath(); pts.forEach((q, i) => { const r = o.p(q); c[i ? 'lineTo' : 'moveTo'](S.X(r[0]), S.Y(r[1])); }); c.stroke(); c.restore(); };
    cv.onpointerdown = e => { at = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); };
    cv.onpointermove = e => { if (!at) return; o.yaw += (e.clientX - at[0]) * .01; o.pitch = clamp(o.pitch + (e.clientY - at[1]) * .01, -1.5, 1.57); at = [e.clientX, e.clientY]; S.paint(); };
    cv.onpointerup = cv.onpointercancel = () => { at = null; };
    cv.onkeydown = e => { const d = { ArrowLeft: [-.1, 0], ArrowRight: [.1, 0], ArrowUp: [0, -.1], ArrowDown: [0, .1] }[e.key]; if (!d) return; e.preventDefault(); o.yaw += d[0]; o.pitch = clamp(o.pitch + d[1], -1.5, 1.57); S.paint(); };
    return o;
  }
  const circle3 = (f, n = 72) => Array.from({ length: n + 1 }, (_, i) => f(i / n * 2 * Math.PI));
  // Pick from a list of curves, each with a remark.
  function gallery(root, items, opt) {
    const S = stage(root, { label: 'A curve drawn from its equation', ...opt }), p = pick(S, items.map(i => M(i.eq)));
    S.draw = () => { const it = items[p.v]; for (const f of it.f) curve(S, f); S.say(it.note); };
  }

  /* ---------- the figures ---------- */
  const D = {};
  D.tester = r => {
    const S = stage(r, { half: 9, label: 'A circle of radius 5 and a point you can move' }), p = { x: 6, y: 2 };
    draggable(S, [p], (q, x, y) => { q.x = clamp(Math.round(x * 2) / 2, -8.5, 8.5); q.y = clamp(Math.round(y * 2) / 2, -5, 5); });
    const trail = [];
    S.draw = () => {
      const v = p.x ** 2 + p.y ** 2, on = v === 25;
      if (on && !trail.some(t => t[0] === p.x && t[1] === p.y)) trail.push([p.x, p.y]);
      S.c.globalAlpha = .28; curve(S, (x, y) => x * x + y * y - 25); S.c.globalAlpha = 1;
      trail.forEach(t => dot(S, ...t, 5, C.geo, C.geo)); dot(S, p.x, p.y, 11, on ? C.geo : C.sun);
      S.say(`Your point is ${M(`x = ${fmt(p.x)}, y = ${fmt(p.y)}`)}, so ${M('x^2 + y^2')} is ${fmt(v, 2)}. ` + (on ? '<strong>That is 25, so this point belongs to the shape.</strong>' : v > 25 ? 'Too big: you are outside.' : 'Too small: you are inside.') + (trail.length > 1 ? ` Found so far: ${trail.length}.` : ''));
    };
  };
  D.zoo = r => gallery(r, [
    { eq: 'y = x', f: [(x, y) => y - x], note: 'Degree 1. Every degree 1 equation in x and y draws a straight line.' },
    { eq: 'y = x^2', f: [(x, y) => y - x * x], note: 'Degree 2. A parabola, the path of a thrown ball.' },
    { eq: 'x^2 + 3y^2 = 6', f: [(x, y) => x * x + 3 * y * y - 6], note: 'Degree 2. An ellipse, the shape of a planet’s orbit.' },
    { eq: 'xy = 1', f: [(x, y) => x * y - 1], note: 'Degree 2. A hyperbola: two separate pieces from a single equation.' },
    { eq: 'y^2 = x^3 - 3x + 1', f: [(x, y) => y * y - x ** 3 + 3 * x - 1], note: 'Degree 3. An elliptic curve. It gets lesson 18 all to itself.' },
    { eq: 'y^2 = x^3 + 2x^2', f: [(x, y) => y * y - x ** 3 - 2 * x * x], note: 'Degree 3. This one crosses itself.' },
    { eq: 'y^2 = x^3', f: [(x, y) => y * y - x ** 3], note: 'Degree 3. This one has a sharp point, called a cusp.' },
    { eq: '(x^2 + y^2)^2 = 6(x^2 - y^2)', f: [(x, y) => (x * x + y * y) ** 2 - 6 * (x * x - y * y)], note: 'Degree 4. Bernoulli’s lemniscate, a figure eight.' },
    { eq: '(x^2 + y^2 - 1)^3 = x^2y^3', f: [(x, y) => (x * x + y * y - 1) ** 3 - x * x * y ** 3], note: 'Degree 6. Equations can be romantic.' },
  ], { half: 3.6 });
  D.andor = r => {
    const S = stage(r, { half: 4.5, label: 'A circle and a line' }), m = pick(S, ['Either equation is true', 'Both equations are true']), h = slider(S, 'Height of the line', -3.2, 3.2, .1, 1);
    S.draw = () => {
      const f = (x, y) => x * x + y * y - 4, g = (x, y) => y - x / 2 - h.v; S.c.globalAlpha = m.v ? .22 : 1;
      const s = curve(S, f); curve(S, g); S.c.globalAlpha = 1; const p = meets(s, g);
      if (m.v) p.forEach(q => dot(S, ...q, 9, C.geo));
      S.say(m.v ? `Points on both: <strong>${p.length}</strong>.` + (p.length ? '' : ' The two equations have no shared solution here.') : 'Every point on the circle or on the line counts. One multiplied equation draws them both.');
    };
  };
  D.staircase = r => {
    const N = 9, S = stage(r, { grid: false, ratio: .72, label: 'A grid of squares. Choosing one shades everything above and to its right' }); let picks = [];
    const t = { x: 5, y: 5 }; const cell = () => Math.min(S.W / (N + 1.2), S.H / (N + .6)), geom = () => { const k = cell(); return [k, (S.W - k * N) / 2 + k * .2, S.H - k * .75]; };
    const gone = (i, j) => picks.some(([a, b]) => i >= a && j >= b);
    const choose = (i, j) => { if (i >= 0 && j >= 0 && i < N && j < N && !gone(i, j)) { picks.push([i, j]); S.paint(); } };
    S.cv.style.cursor = 'pointer'; S.cv.tabIndex = 0; S.cv.onclick = e => { const b = S.cv.getBoundingClientRect(), [k, x, y] = geom(); choose(Math.floor((e.clientX - b.left - x) / k), Math.floor((y - e.clientY + b.top) / k)); };
    S.cv.onkeydown = e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (d) { t.x = clamp(t.x + d[0], 0, N - 1); t.y = clamp(t.y + d[1], 0, N - 1); t.on = 1; } else if (e.key === 'Enter' || e.key === ' ') choose(t.x, t.y); else return; e.preventDefault(); S.paint(); };
    button(S, 'Start again', () => { picks = []; });
    S.draw = () => {
      const [k, x, y] = geom(), c = S.c;
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
        const P = picks.some(p => p[0] === i && p[1] === j); c.fillStyle = P ? C.alg : gone(i, j) ? '#BFC9F5' : '#F4F6FD'; c.fillRect(x + i * k + 1, y - (j + 1) * k + 1, k - 2, k - 2);
        if (P) { const n = picks.findIndex(p => p[0] === i && p[1] === j) + 1; c.fillStyle = '#fff'; c.font = `700 ${k * .42}px Familjen,sans-serif`; c.textAlign = 'center'; c.fillText(n, x + (i + .5) * k, y - (j + .36) * k); }
        if (t.on && t.x === i && t.y === j) { c.strokeStyle = C.geo; c.lineWidth = 3; c.strokeRect(x + i * k + 2, y - (j + 1) * k + 2, k - 4, k - 4); }
      }
      for (let i = 0; i < N; i++) { text(S, i, x + (i + .5) * k, y + k * .5, { align: 'center', col: C.soft, size: 13 }); text(S, i, x - k * .3, y - (i + .35) * k, { align: 'center', col: C.soft, size: 13 }); }
      const left = N * N - Array.from({ length: N * N }, (_, q) => gone(q % N, q / N | 0)).filter(Boolean).length;
      S.say(!picks.length ? 'Choose any square to begin.' : left ? `Choices so far: <strong>${picks.length}</strong>. Squares still free: ${left}.` : `<strong>Game over after ${plural(picks.length, 'choice')}.</strong> Try to make it last longer. However clever you are, it always ends.`);
    };
  };
  D.roots = r => {
    const S = stage(r, { half: 6.4, grid: false, label: 'A parabola on the left and its two solutions on the right' }), s = slider(S, 'Lift the curve by', -4, 4, .1, -2);
    S.draw = () => {
      const { c, W, H } = S, w = W / 2, k = w / 7, h = s.v; const ax = (ox, oy, t) => { c.strokeStyle = C.axis; c.lineWidth = 1; c.beginPath(); c.moveTo(ox - w / 2 + 8, oy); c.lineTo(ox + w / 2 - 8, oy); c.moveTo(ox, 34); c.lineTo(ox, H - 8); c.stroke(); text(S, t, ox - w / 2 + 12, 22); };
      const oy = H * .58, a = [w / 2, oy], b = [w * 1.5, oy]; ax(...a, 'The curve'); ax(...b, 'Its solutions');
      c.save(); c.beginPath(); c.rect(0, 30, w - 4, H); c.clip(); c.strokeStyle = C.geo; c.lineWidth = 3.5; c.beginPath(); for (let x = -3.4; x <= 3.4; x += .05) c.lineTo(a[0] + x * k, a[1] - (x * x + h) * k * .6); c.stroke(); c.restore();
      text(S, 'imaginary', b[0] + 6, 46, { col: C.soft, size: 13 }); text(S, 'ordinary', W - 10, oy - 7, { col: C.soft, size: 13, align: 'right' });
      const q = Math.sqrt(Math.abs(h)), pt = (x, y) => { c.beginPath(); c.arc(x, y, 8, 0, 7); c.fillStyle = C.sun; c.fill(); c.lineWidth = 2; c.strokeStyle = C.ink; c.stroke(); };
      for (const e of [-1, 1]) { if (h <= 0) { pt(a[0] + e * q * k, a[1]); pt(b[0] + e * q * k, b[1]); } else pt(b[0], b[1] + e * q * k); }
      S.say(`Solving ${M(`x^2 ${h < 0 ? '-' : '+'} ${fmt(Math.abs(h))} = 0`)}. ` + (h < 0 ? 'Two ordinary solutions, where the curve crosses the horizontal line.' : h === 0 ? 'The two solutions have landed on top of each other. We count that as one solution, twice.' : 'The curve no longer touches the line, yet there are <strong>still two solutions</strong>. They have stepped off sideways into the complex numbers.'));
    };
  };
  D.rails = r => {
    const S = stage(r, { grid: false, half: 1, label: 'Two parallel railway tracks seen from above, then in perspective' }), t = slider(S, 'Raise your head', 0, 80, 1, 0, v => v + '°');
    S.draw = () => {
      const { c, W, H } = S, ph = (89.9 - t.v) * Math.PI / 180, s = Math.sin(ph), q = Math.cos(ph), K = W * .55, R = .3;
      const P = (X, Z) => { const d = Z * q + s; return [W / 2 + X / d * K, H / 2 - (Z * s - q) / d * K]; }, near = Math.max(-60, (.12 - s) / q), hy = H / 2 - Math.tan(ph) * K;
      c.fillStyle = '#EAF4EE'; c.fillRect(0, Math.max(0, hy), W, H); if (hy > 0) { c.fillStyle = '#DCE6FF'; c.fillRect(0, 0, W, hy); }
      c.strokeStyle = C.axis; for (let z = Math.ceil(near / .35); z < 160; z++) { const a = P(-R * 1.4, z * .35), b = P(R * 1.4, z * .35); if (b[1] < hy || a[1] < -20 || a[1] > H + 40) continue; c.lineWidth = Math.max(.4, 9 / (z * .35 * q + s)); c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); }
      c.strokeStyle = C.geo; c.lineWidth = 5; for (const e of [-1, 1]) { c.beginPath(); c.moveTo(...P(e * R, near)); c.lineTo(...P(e * R, 1e7)); c.stroke(); }
      const seen = hy > 8; if (seen) { c.strokeStyle = C.ink; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, hy); c.lineTo(W, hy); c.stroke(); c.beginPath(); c.arc(W / 2, hy, 9, 0, 7); c.fillStyle = C.sun; c.fill(); c.lineWidth = 2; c.stroke(); text(S, 'the horizon', 12, hy - 8); }
      S.say(t.v === 0 ? 'Looking straight down, the rails are parallel and never meet.' : seen ? '<strong>There it is.</strong> The rails meet at a point on the horizon. We simply declare that point to be real.' : 'The rails are starting to lean towards each other. Keep going.');
    };
  };
  D.tangent = r => {
    const S = stage(r, { half: 4, cy: 1.4, label: 'A parabola and a horizontal line' }), h = slider(S, 'Height of the line', -1, 3, .05, 2, v => fmt(v, 2));
    S.draw = () => {
      curve(S, (x, y) => y - x * x); through(S, [0, h.v], [1, h.v], C.geo, 3.5); const q = Math.sqrt(Math.max(0, h.v));
      if (h.v > 0) { dot(S, q, h.v, 9); dot(S, -q, h.v, 9); } if (h.v === 0) { dot(S, 0, 0, 13); text(S, '×2', S.X(0) + 18, S.Y(0) - 14, { weight: 700, size: 18 }); }
      S.say(h.v > 0 ? `Two meeting points, ${fmt(2 * q, 2)} apart.` : h.v === 0 ? '<strong>They have merged.</strong> The line only touches the curve. We count this point twice.' : 'The two points are now complex numbers. You cannot see them, but there are still two.');
    };
  };
  D.bezout = r => {
    const e1 = (x, y) => x * x / 9 + y * y - 1.5, cub = (x, y) => y - (x ** 3 - 4 * x) / 1.8;
    const A = [
      { n: 'Line and ellipse', a: 1, b: 2, f: (x, y) => y - x / 3, g: e1 }, { n: 'Two ellipses', a: 2, b: 2, f: e1, g: (x, y) => x * x + y * y / 5 - 1 },
      { n: 'Line and cubic', a: 1, b: 3, f: (x, y) => y - x / 3, g: cub }, { n: 'Ellipse and cubic', a: 2, b: 3, f: (x, y) => x * x / 7 + y * y / 2 - 1, g: cub },
      { n: 'Two cubics', a: 3, b: 3, f: (x, y) => x - (y ** 3 - 4 * y) / 1.8, g: cub }];
    const S = stage(r, { half: 4.6, label: 'Two curves and the points where they meet' }), p = pick(S, A.map(a => a.n), 3), h = slider(S, 'Slide one curve up or down', -4, 4, .05, 0, v => fmt(v, 2));
    S.draw = () => {
      const q = A[p.v], f = (x, y) => q.f(x, y - h.v), s = contour(S, f, 3); strokeSegs(S, s); curve(S, q.g, '#E77CA6'); const m = meets(s, q.g).filter(v => Math.abs(v[0]) < S.half); m.forEach(v => dot(S, ...v, 7));
      const T = q.a * q.b, n = Math.min(m.length, T); S.say(`Degrees ${q.a} and ${q.b}, so Bézout promises ${q.a} × ${q.b} = <strong>${T}</strong>. You can see <strong>${n}</strong>. ` + (n === T ? 'All of them are in view.' : `The other ${T - n} are touching points counted more than once, complex, at infinity, or out of the frame.`));
    };
  };
  D.pascal = r => {
    const S = stage(r, { half: 5.6, label: 'A hexagon with its corners on an ellipse' }), a = 2.6, b = 1.7, P = [2.6, 1.75, .6, 5.8, 4.9, 3.9].map(t => ({ t, x: a * Math.cos(t), y: b * Math.sin(t) }));
    // corners are joined in this order
    const O = [0, 4, 2, 5, 1, 3];
    draggable(S, P, (p, x, y) => { p.t = Math.atan2(y / b, x / a); p.x = a * Math.cos(p.t); p.y = b * Math.sin(p.t); });
    const cr = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], h = p => [p.x, p.y, 1];
    S.draw = () => {
      curve(S, (x, y) => x * x / a / a + y * y / b / b - 1); const Q = O.map(i => P[i]), cols = [C.alg, '#0E8A6B', '#8A4FD0'], X = [];
      for (let i = 0; i < 3; i++) { const e = [Q[i], Q[i + 1]], f = [Q[i + 3], Q[(i + 4) % 6]]; for (const [u, v] of [e, f]) through(S, [u.x, u.y], [v.x, v.y], cols[i], 2); const x = cr(cr(h(e[0]), h(e[1])), cr(h(f[0]), h(f[1]))); X.push(x); }
      const l = cr(X[0], X[2]), n = Math.hypot(l[0], l[1]); if (n > 1e-9) { const o = [-l[0] * l[2] / n / n, -l[1] * l[2] / n / n]; through(S, o, [o[0] - l[1] / n, o[1] + l[0] / n], C.sun, 6); }
      P.forEach(p => dot(S, p.x, p.y, 8, '#fff')); let vis = 0; X.forEach(x => { const u = x[0] / x[2], v = x[1] / x[2]; if (Math.abs(u) < S.half && Math.abs(v - S.cy) < S.half * .62) { vis++; dot(S, u, v, 8); } });
      S.say('Lines of the same colour are opposite sides of the hexagon. Each pair meets at a yellow dot, and <strong>the three dots are always on one straight line</strong>.' + (vis < 3 ? ' A dot has moved out of the frame, but the yellow line still points to it.' : ''));
    };
  };
  D.pencil = r => {
    const S = stage(r, { half: 4, label: 'Two curves and a mixture of them' }), t = slider(S, 'How much of the second equation to add', -4, 4, .05, .6, v => fmt(v, 2));
    const f = (x, y) => x * x / 6 + y * y / 2.5 - 1, g = (x, y) => y - x * x + 2.2;
    S.draw = () => {
      const s = contour(S, f); S.c.globalAlpha = .3; strokeSegs(S, s); curve(S, g); S.c.globalAlpha = 1; curve(S, (x, y) => f(x, y) + t.v * g(x, y), C.geo, 4); meets(s, g).forEach(p => dot(S, ...p, 8));
      S.say('The faint curves are the two original equations. The bold curve is their mixture. It changes shape completely, but <strong>it never lets go of the yellow points</strong>, because both originals are zero there.');
    };
  };
  D.same = r => gallery(r, [
    { eq: 'x = 0', f: [x => x], note: 'A vertical line. The simplest equation for it.' },
    { eq: 'x^2 = 0', f: [x => x], note: 'A different equation, the same line. If x times x is zero, then x is zero.' },
    { eq: 'x^3 = 0', f: [x => x], note: 'The same line again. Powers do not change the picture.' },
    { eq: 'xy = 0', f: [x => x, (x, y) => y], note: 'Now the picture really is different. Zero if x is zero or if y is zero, so we get two lines.' },
    { eq: 'x^2y^5 = 0', f: [x => x, (x, y) => y], note: 'The powers disappear from view. This draws the same two lines as xy = 0.' },
    { eq: 'x^2 + 1 = 0', f: [], note: 'With ordinary numbers there is nothing to draw. With complex numbers there are two lines, x = i and x = −i. The theorem below needs complex numbers for this reason.' },
  ]);
  D.split = r => {
    const S = stage(r, { half: 4, label: 'A hyperbola that breaks into two lines' }), t = slider(S, 'Number on the right-hand side', -3, 3, .1, 1.5);
    S.draw = () => { if (Math.abs(t.v) < 1e-9) { curve(S, x => x); curve(S, (x, y) => y); } else curve(S, (x, y) => x * y - t.v); S.say(`${M(`xy = ${fmt(t.v)}`)}. ` + (Math.abs(t.v) < 1e-9 ? '<strong>It has broken into two lines</strong>, because <span class="m"><i>xy</i></span> is a product of two simpler equations.' : 'One irreducible curve. It looks like two pieces here, but with complex numbers they are joined.')); };
  };
  D.cuts = r => {
    const S = stage(r, { half: 3.7, grid: false, ratio: .7, label: 'Space, a sphere, a circle, then two points' }), p = pick(S, ['No equations', 'One equation', 'Two equations', 'Three equations'], 1), o = orbit(S);
    S.draw = () => {
      const B = 1.6, R = 1.5, n = p.v; for (const u of [-B, B]) for (const v of [-B, B]) { o.path([[u, v, -B], [u, v, B]], C.axis, 1.2); o.path([[u, -B, v], [u, B, v]], C.axis, 1.2); o.path([[-B, u, v], [B, u, v]], C.axis, 1.2); }
      if (n) { const a = n === 1 ? .75 : .16; S.c.globalAlpha = a; for (let i = -3; i <= 3; i++) { const z = R * Math.sin(i * Math.PI / 8), q = R * Math.cos(i * Math.PI / 8); o.path(circle3(t => [q * Math.cos(t), q * Math.sin(t), z]), C.geo, 1.6); } for (let i = 0; i < 8; i++) { const w = i * Math.PI / 8; o.path(circle3(t => [R * Math.cos(t) * Math.cos(w), R * Math.cos(t) * Math.sin(w), R * Math.sin(t)]), C.geo, 1.6); } S.c.globalAlpha = 1; }
      const h = .5, q = Math.sqrt(R * R - h * h); if (n === 2) o.path(circle3(t => [q * Math.cos(t), q * Math.sin(t), h]), C.geo, 5); if (n === 3) { o.path(circle3(t => [q * Math.cos(t), q * Math.sin(t), h]), '#E77CA6', 2); for (const e of [-1, 1]) { const z = o.p([0, e * q, h]); dot(S, z[0], z[1], 9, C.geo); } }
      S.say(['<strong>Dimension 3.</strong> All of space. You can move in three independent directions.', '<strong>Dimension 2.</strong> One equation leaves a surface, here a sphere.', '<strong>Dimension 1.</strong> A second equation (a level plane) leaves a circle.', '<strong>Dimension 0.</strong> A third equation leaves separate points, with no room to move.'][n] + ' Drag to turn.');
    };
  };
  D.zoom = r => {
    const A = [['Smooth point', (x, y) => y - x * x / 1.5 - x / 3, 'It is turning into a straight line.'], ['Crossing', (x, y) => y * y - x ** 3 - x * x, 'However close you get, there are always two lines, never one.'], ['Cusp', (x, y) => y * y - x ** 3, 'It never becomes an ordinary line through the point. It folds back on itself, sharper and sharper.']];
    const S = stage(r, { half: 2.5, label: 'A curve near one point' }), p = pick(S, A.map(a => a[0])), z = slider(S, 'Magnification', 0, 5, .05, 0, v => '×' + (2 ** v).toFixed(v < 2 ? 1 : 0));
    S.draw = () => { const f = A[p.v][1]; curve(S, f, C.geo, 4); dot(S, 0, 0, 7); S.say(z.v < 2.5 ? 'Zoom in on the yellow point.' : `<strong>${A[p.v][2]}</strong>`); };
    const paint = S.paint; S.paint = () => { S.half = 2.5 / 2 ** z.v; paint(); };
  };
  D.blowup = r => {
    const S = stage(r, { half: 2.5, grid: false, ratio: .72, cy: .3, label: 'A self-crossing curve being lifted into space' }), h = slider(S, 'Lift each point by its slope', 0, 1, .01, 0, v => Math.round(v * 100) + '%'), o = orbit(S, .5, 1.05);
    S.draw = () => {
      const F = t => [t * t - 1, t * (t * t - 1)], pts = Array.from({ length: 121 }, (_, i) => -1.55 + i * 3.1 / 120), g = 1.6;
      for (let i = -g; i <= g + .01; i += .4) { o.path([[i, -g, 0], [i, g, 0]], C.grid, 1.2); o.path([[-g, i, 0], [g, i, 0]], C.grid, 1.2); }
      o.path([[0, 0, -1.2], [0, 0, 1.2]], C.axis, 1.5, [5, 5]);
      o.path(pts.map(t => [...F(t), 0]), '#EBA3BF', 3); o.path(pts.map(t => [...F(t), t * h.v]), C.geo, 5);
      for (const t of [-1, 1]) { const q = o.p([0, 0, t * h.v]); dot(S, q[0], q[1], 8); }
      S.say(h.v < .02 ? 'Flat on the page, the curve runs through one point twice. Lift it.' : h.v < .7 ? 'The two passes have different slopes, so they rise to different heights.' : '<strong>No crossing any more.</strong> The lifted curve is smooth, and its shadow is the old curve. Drag to look around.');
    };
  };
  D.stereo = r => {
    const S = stage(r, { half: 2.1, label: 'A line through a point of a circle' }), m = slider(S, 'Rise', 1, 9, 1, 1, v => v), n = slider(S, 'Run', 1, 10, 1, 2, v => v);
    const gcd = (a, b) => b ? gcd(b, a % b) : a;
    S.draw = () => {
      const a = m.v, b = n.v, X = b * b - a * a, Y = 2 * a * b, Z = a * a + b * b, k = gcd(gcd(Math.abs(X), Y), Z); curve(S, (x, y) => x * x + y * y - 1); through(S, [-1, 0], [X / Z, Y / Z], C.ink, 2); dot(S, -1, 0, 8, '#fff'); dot(S, X / Z, Y / Z, 9);
      const [x, y, z] = [X / k, Y / k, Z / k].map(Math.abs);
      S.say(`Slope ${a}/${b} hits the circle at ${M(`x = ${fmt(X / k, 0)}/${z}, y = ${y}/${z}`)}. ` + (x ? `Clear the fractions: <strong>${x}² + ${y}² = ${z}²</strong>, or ${x * x} + ${y * y} = ${z * z}.` : 'This is the top of the circle. Change one slider to get a triangle.'));
    };
  };
  D.genus = r => {
    const S = stage(r, { half: 5, grid: false, ratio: .55, label: 'A surface with holes' }), d = slider(S, 'Degree of the curve', 1, 6, 1, 3, v => v);
    const rows = { 0: [], 1: [1], 3: [1, 2], 6: [3, 3], 10: [3, 4, 3] };
    S.draw = () => {
      const g = (d.v - 1) * (d.v - 2) / 2, c = S.c, L = rows[g], s = g > 6 ? 1.55 : 1.9, P = []; L.forEach((n, j) => { for (let i = 0; i < n; i++) P.push([(i - (n - 1) / 2) * s, ((L.length - 1) / 2 - j) * s * .86]); });
      const R = g ? s * .72 : 1.9, k = S.k, all = g ? P : [[0, 0]]; const blob = (e, col) => { c.fillStyle = c.strokeStyle = col; c.lineCap = 'round'; c.lineWidth = (R + e) * 1.7 * k; for (const a of all) { c.beginPath(); c.arc(S.X(a[0]), S.Y(a[1]), (R + e) * k, 0, 7); c.fill(); for (const b of all) if (Math.hypot(a[0] - b[0], a[1] - b[1]) < s * 1.1) { c.beginPath(); c.moveTo(S.X(a[0]), S.Y(a[1])); c.lineTo(S.X(b[0]), S.Y(b[1])); c.stroke(); } } };
      blob(.05, C.geo); blob(0, '#F3B3CA');
      for (const [x, y] of P) { const w = s * .3 * k, X = S.X(x), Y = S.Y(y); c.beginPath(); c.moveTo(X - w * .8, Y); c.quadraticCurveTo(X, Y - w * .75, X + w * .8, Y); c.quadraticCurveTo(X, Y + w * .75, X - w * .8, Y); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = C.geo; c.lineWidth = 3; c.beginPath(); c.moveTo(X - w * .8, Y); c.quadraticCurveTo(X, Y - w * .75, X + w * .8, Y); c.moveTo(X - w * 1.15, Y - w * .28); c.quadraticCurveTo(X, Y + w * 1.05, X + w * 1.15, Y - w * .28); c.stroke(); }
      if (!g) { c.strokeStyle = C.geo; c.lineWidth = 2; c.beginPath(); c.ellipse(S.X(0), S.Y(0), R * k, R * k * .28, 0, 0, Math.PI); c.stroke(); }
      S.say(`Degree ${d.v}: (${d.v} − 1) × (${d.v} − 2) ÷ 2 = <strong>${plural(g, 'hole')}</strong>. ` + (g === 0 ? 'A plain sphere.' : g === 1 ? 'A doughnut. This is an elliptic curve.' : 'Curves with two or more holes behave very differently, as lesson 22 shows.'));
    };
  };
  D.group = r => {
    const A = -2, B = 2, F = x => x ** 3 + A * x + B, S = stage(r, { half: 5.4, label: 'An elliptic curve with two points to add' }), P = [{ x: -1.4, s: 1 }, { x: .4, s: 1 }], root = -1.7692923542;
    P.forEach(p => { p.y = p.s * Math.sqrt(F(p.x)); });
    draggable(S, P, (p, x, y) => { let best = 1e9, bx = p.x; for (let t = root; t < 2.75; t += .01) { const e = (t - x) ** 2 + (Math.sqrt(Math.max(0, F(t))) - Math.abs(y)) ** 2; if (e < best) { best = e; bx = t; } } p.x = bx; p.y = (y < 0 ? -1 : 1) * Math.sqrt(Math.max(0, F(bx))); });
    S.draw = () => {
      curve(S, (x, y) => y * y - F(x)); const [p, q] = P, same = Math.abs(p.x - q.x) < .012 && Math.abs(p.y - q.y) < .05, vert = Math.abs(p.x - q.x) < .012 && !same || same && Math.abs(p.y) < .05;
      if (vert) { through(S, [p.x, 0], [p.x, 1], C.ink, 2); S.say('The line is vertical, so the third point is the one at infinity. That point plays the role of <strong>zero</strong>.'); }
      else {
        const m = same ? (3 * p.x ** 2 + A) / (2 * p.y) : (q.y - p.y) / (q.x - p.x), x = m * m - p.x - q.x, y = p.y + m * (x - p.x); through(S, [p.x, p.y], [p.x + 1, p.y + m], C.ink, 2); through(S, [x, 0], [x, 1], C.soft, 1.5, [6, 6]); dot(S, x, y, 7, '#fff'); dot(S, x, -y, 10); text(S, 'P + Q', S.X(x) + 14, S.Y(-y) + 5, { weight: 700, size: 17 });
        S.say(`The line through P and Q meets the curve once more (white dot). Flip it over the horizontal axis and you land on <strong>P + Q</strong>.` + (Math.abs(x) > S.half || Math.abs(y) > 3.3 ? ' It is outside the frame just now, so drag P or Q to bring it back.' : ''));
      }
      [['P', p], ['Q', q]].forEach(([n, a]) => { dot(S, a.x, a.y, 9, C.alg, '#fff'); text(S, n, S.X(a.x) - 8, S.Y(a.y) - 16, { weight: 700, size: 17, align: 'right' }); });
    };
  };
  D.rr = r => {
    const S = stage(r, { half: 5, grid: false, ratio: .5, label: 'A chart of how many functions are allowed' }), g = slider(S, 'Holes in the surface', 0, 5, 1, 1, v => v), d = slider(S, 'Poles you allow', 0, 12, 1, 4, v => v);
    const lo = (d, g) => Math.max(1, d - g + 1), hi = (d, g) => d > 2 * g - 2 ? d - g + 1 : Math.floor(d / 2) + 1;
    S.draw = () => {
      const { c, W, H } = S, L = 44, bw = (W - L - 12) / 13, k = (H - 62) / 13, y0 = H - 42; for (let y = 0; y <= 12; y += 4) { c.strokeStyle = C.grid; c.lineWidth = 1; c.beginPath(); c.moveTo(L, y0 - y * k); c.lineTo(W - 10, y0 - y * k); c.stroke(); text(S, y, L - 10, y0 - y * k + 5, { size: 13, col: C.soft, align: 'right' }); }
      for (let i = 0; i <= 12; i++) { const a = lo(i, g.v), b = Math.max(a, hi(i, g.v)), x = L + i * bw + bw * .15, w = bw * .7, on = i === d.v; c.fillStyle = on ? C.alg : '#AEBBF3'; c.fillRect(x, y0 - a * k, w, a * k); if (b > a) { c.strokeStyle = on ? C.alg : '#AEBBF3'; c.lineWidth = 2; c.setLineDash([4, 3]); c.strokeRect(x + 1, y0 - b * k, w - 2, (b - a) * k); c.setLineDash([]); } text(S, i, x + w / 2, y0 + 17, { size: 13, align: 'center', col: on ? C.ink : C.soft, weight: on ? 700 : 500 }); }
      text(S, 'poles allowed', (W + L) / 2, H - 6, { size: 13, align: 'center', col: C.soft }); text(S, 'independent functions', L, 13, { size: 13, col: C.soft });
      const a = lo(d.v, g.v), b = Math.max(a, hi(d.v, g.v)); S.say(d.v > 2 * g.v - 2 ? `Enough poles for the simple rule: ${d.v} − ${g.v} + 1 = <strong>${plural(a, 'independent function')}</strong>, exactly.` : a === b ? `<strong>${plural(a, 'independent function')}</strong>.` : `Between <strong>${a} and ${b}</strong>, depending on where the poles are (dashed). The correction term in the theorem settles which.`);
    };
  };
  D.surface = r => {
    const d = document.createElement('div'); d.className = 'surface'; d.style.cssText = 'aspect-ratio:1;max-width:34rem;width:100%;margin:auto'; r.append(d); const s = window.mountSurface(d), c = document.createElement('div'); d.querySelector('canvas')?.style.setProperty('background', 'transparent'); c.className = 'controls'; if (!s) return;
    pick({ ctl: c, paint() {} }, ['Show the 27 lines', 'Hide them'], 0, i => s.lines(!i)); r.append(c);
  };
  D.clock = r => {
    const ps = [5, 7, 11, 13, 17, 19, 29, 31, 37, 41], S = stage(r, { grid: false, ratio: .8, label: 'Solutions of a cubic equation in clock arithmetic' }), s = slider(S, 'Hours on the clock', 0, ps.length - 1, 1, 2, i => ps[i]);
    S.draw = () => {
      const p = ps[s.v], c = S.c, k = Math.min(S.W, S.H) * .94 / p, x0 = (S.W - k * p) / 2, y0 = (S.H + k * p) / 2; let n = 1; c.fillStyle = '#F4F6FD'; c.fillRect(x0, y0 - k * p, k * p, k * p);
      for (let x = 0; x < p; x++) for (let y = 0; y < p; y++) { const on = (y * y - x ** 3 + x - 1) % p === 0; if (on) n++; c.beginPath(); c.arc(x0 + (x + .5) * k, y0 - (y + .5) * k, on ? k * .4 : Math.max(.8, k * .06), 0, 7); c.fillStyle = on ? C.geo : C.axis; c.fill(); }
      const e = 2 * Math.sqrt(p); S.say(`Points on the curve: <strong>${n}</strong>, including one at infinity. The guess is ${p} + 1 = ${p + 1}. We missed by ${Math.abs(n - p - 1)}, and the theorem allows at most ${fmt(e)}.`);
    };
  };
  D.fermat = r => {
    const S = stage(r, { half: 2.1, label: 'The curve x to the n plus y to the n equals 1' }), n = slider(S, 'Power', 2, 9, 1, 2, v => v), gcd = (a, b) => b ? gcd(b, a % b) : a, R = [];
    for (let b = 2; b < 14; b++) for (let a = 1; a < b; a++) if (gcd(a, b) === 1) { const z = a * a + b * b; R.push([(b * b - a * a) / z, 2 * a * b / z]); }
    S.draw = () => {
      const N = n.v; curve(S, (x, y) => x ** N + y ** N - 1); const P = N === 2 ? R.flatMap(([x, y]) => [[x, y], [-x, y], [x, -y], [-x, -y]]) : []; P.forEach(p => dot(S, ...p, 4)); const E = N % 2 ? [[1, 0], [0, 1]] : [[1, 0], [0, 1], [-1, 0], [0, -1]]; E.forEach(p => dot(S, ...p, 7));
      const g = (N - 1) * (N - 2) / 2; S.say(N === 2 ? 'No holes. Fraction points crowd the whole circle. A few hundred are drawn, and there are infinitely many.' : `${plural(g, 'hole')[0].toUpperCase() + plural(g, 'hole').slice(1)}. The only fraction points are the <strong>${E.length} obvious ones</strong>, where ${M('x')} or ${M('y')} is zero.`);
    };
  };
  D.primes = r => {
    const S = stage(r, { grid: false, ratio: .42, label: 'A whole number drawn as a graph over the prime numbers' }), n = slider(S, 'Your number', 1, 120, 1, 60, v => v), ps = [2, 3, 5, 7, 11, 13, 17, 19];
    S.draw = () => {
      const { c, W, H } = S, y0 = H - 40, w = (W - 30) / ps.length, k = (H - 85) / 18, z = []; c.strokeStyle = C.geo; c.lineWidth = 3; c.beginPath(); c.moveTo(12, y0); c.lineTo(W - 12, y0); c.stroke();
      ps.forEach((p, i) => { const v = n.v % p, x = 15 + (i + .5) * w; if (!v) z.push(p); c.strokeStyle = '#AEBBF3'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y0 - v * k); c.stroke(); c.beginPath(); c.arc(x, y0 - v * k, v ? 6 : 10, 0, 7); c.fillStyle = v ? C.alg : C.sun; c.fill(); if (!v) { c.strokeStyle = C.ink; c.lineWidth = 2; c.stroke(); } text(S, v, x, y0 - v * k - 15, { align: 'center', col: C.alg }); text(S, p, x, y0 + 27, { align: 'center', weight: 700, col: C.geo }); });
      S.say(`The points of the shape are primes (pink). Above each prime stands the remainder when ${n.v} is divided by it. ` + (z.length ? `The number ${n.v} <strong>is zero at ${z.join(', ')}</strong>: exactly the primes shown here that divide it.` : `The number ${n.v} is not zero at any prime shown here.`));
    };
  };
  const start = () => document.querySelectorAll('[data-demo]').forEach(r => { const f = D[r.dataset.demo]; if (!f) return console.error('no demo', r.dataset.demo); f(r); });
  start();
  document.fonts?.load('500 15px Familjen').then(() => stages.forEach(S => S.paint())); // labels need the font
})();
