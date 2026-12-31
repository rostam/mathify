// Numbers, labels and plots shared by the figures in moduli.js, infinity.js, embed.js, knots.js, tableaux.js, contour.js and problems.js.
(() => {
  const { C, text, poly, lerp } = window.Mathify;
  const PI = Math.PI, { cosh, sinh, tanh, acosh, sqrt, exp, floor, round, abs, sin, cos } = Math, range = (n, f = i => i) => Array.from({ length: n }, (_, i) => f(i)), sum = a => a.reduce((x, y) => x + y, 0);
  const num = (v, d = 2) => String(abs(v) < .5 * 10 ** -d ? 0 : +v.toFixed(d)).replace('-', '−'), big = v => round(v).toLocaleString('en'), pct = (v, d = 0) => num(100 * v, d) + '%', gcd = (a, b) => b ? gcd(b, a % b) : a;
  const SKY = '#96ACFA', PALE = '#FAB0CB', WASH = '#E8ECFB', KIN = [PALE, '#FFE08A', '#C9D3FB', '#F7C6A8', '#BFE3D0', '#E3C6F2', '#FFD0DF', '#D9E7A9'];
  const luck = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const label = (S, s, x, y, o = {}) => text(S, s, S.X(x), S.Y(y), { size: S.W < 480 ? 12 : 15, ...o });
  const line = (S, a, b, col = C.geo, w = 3) => poly(S, [a, b], col, w);
  const clip = (S, p, fn) => { const c = S.c; c.save(); c.beginPath(); p.forEach(q => c.lineTo(S.X(q[0]), S.Y(q[1]))); c.closePath(); c.clip(); fn(); c.restore(); };
  // A box with axes. Returns the map from values to drawing coordinates.
  const plot = (S, [x0, x1], [y0, y1], { l = -4, r = 4.3, b = -2.1, t = 2.4, xt = 1, yt = 1, xs = '', ys = '', fy = num, fx = num } = {}) => { const P = (x, y) => [lerp(l, r, (x - x0) / (x1 - x0)), lerp(b, t, (y - y0) / (y1 - y0))]; for (let v = Math.ceil(y0 / yt) * yt; v <= y1 + 1e-9; v += yt) { line(S, P(x0, v), P(x1, v), C.grid, 1); label(S, fy(v), l - .1, P(x0, v)[1] - .06, { align: 'right', col: C.soft, size: 12 }); } for (let v = Math.ceil(x0 / xt) * xt; v <= x1 + 1e-9; v += xt) { line(S, P(v, y0), [P(v, y0)[0], b - .07], C.soft, 1); label(S, fx(v), P(v, y0)[0], b - .32, { align: 'center', col: C.soft, size: 12 }); } line(S, [l, b], [r, b], C.soft, 1.5); if (xs) label(S, xs, r, b + .14, { align: 'right', col: C.soft, size: 12 }); if (ys) label(S, ys, l + .1, t - .02, { col: C.soft, size: 12 }); return P; };
  Object.assign(window.Mathify, { PI, range, sum, num, big, pct, gcd, SKY, PALE, WASH, KIN, luck, label, line, clip, plot });
})();
