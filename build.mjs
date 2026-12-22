// Turns lessons/*.md into a static site in docs/. No dependencies: `node build.mjs`
import fs from 'node:fs';
const PARTS = [
  ['Shapes from equations', 'What the subject is about, starting from a circle.'],
  ['Counting where shapes meet', 'Repairing the rules until the count always comes out right.'],
  ['The dictionary', 'Translating between equations and shapes, in both directions.'],
  ['Corners, holes and arithmetic', 'What makes one curve different from another.'],
  ['The famous summits', 'Celebrated theorems, now within reach.'],
  ['Modern tools', 'How today’s geometers glue, cover and collect shapes.'],
  ['The living frontier', 'Recent breakthroughs, and what nobody knows yet.'],
];
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const math = s => '<span class="m">' + esc(s)
  .replace(/\^\{([^}]*)\}|\^(\S)/g, (_, a, b) => `⟦${a ?? b}⟧`)
  .replace(/_\{([^}]*)\}|_(\S)/g, (_, a, b) => `⟪${a ?? b}⟫`)
  .replace(/&(?:amp|lt|gt);|deg|dim|Spec|max|[A-Za-zℓ]/g, c => c.length > 1 ? c : `<i>${c}</i>`)
  .replace(/-/g, '−').replace(/\*/g, '·')
  .replace(/⟦/g, '<sup>').replace(/⟧/g, '</sup>').replace(/⟪/g, '<sub>').replace(/⟫/g, '</sub>') + '</span>';
const inline = s => {
  const held = []; // maths is set aside first, so colours and emphasis can wrap around it
  return esc(s.replace(/\$([^$]+)\$/g, (_, m) => `\u0001${held.push(math(m)) - 1}\u0002`))
    .replace(/\{([ga]):([^}]+)\}/g, '<span class="$1">$2</span>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\u0001(\d+)\u0002/g, (_, n) => held[n]);
};
function blocks(src) {
  return src.trim().split(/\n\s*\n/).map(b => {
    if (b.startsWith('## ')) return `<h2>${inline(b.slice(3))}</h2>`;
    if (/^- /.test(b)) return '<ul>' + b.split(/\n(?=- )/).map(l => `<li>${inline(l.slice(2))}</li>`).join('') + '</ul>';
    if (/^\d+\. /.test(b)) return '<ol>' + b.split(/\n(?=\d+\. )/).map(l => `<li>${inline(l.replace(/^\d+\. /, ''))}</li>`).join('') + '</ol>';
    if (/^\$\$/.test(b)) return `<p class="display">${math(b.replace(/\$\$/g, '').trim())}</p>`;
    return `<p>${inline(b)}</p>`;
  }).join('\n');
}
function quiz(src) {
  return src.trim().split(/\n\s*\n/).map(q => {
    const lines = q.split('\n'), ask = lines.filter(l => !/^(- \[|> )/.test(l)).join(' ');
    const opts = lines.filter(l => l.startsWith('- ['));
    if (opts.filter(o => o[3] === 'x').length !== 1) throw Error('quiz needs one right answer: ' + ask);
    return `<fieldset class="q"><legend>${inline(ask)}</legend>${opts.map(o =>
      `<button type="button" data-ok="${o[3] === 'x' ? 1 : 0}">${inline(o.slice(6))}</button>`).join('')}
      <p class="why" role="status" hidden>${inline(lines.filter(l => l.startsWith('> ')).map(l => l.slice(2)).join(' '))}</p></fieldset>`;
  }).join('\n');
}
function body(src) {
  return src.split(/^(:::[\s\S]*?^:::)$/m).map(p => {
    const m = p.match(/^::: ?(\w+) ?(.*)\n([\s\S]*?):::$/);
    if (!m) return p.trim() ? blocks(p) : '';
    const [, kind, arg, inner] = m;
    if (kind === 'demo') return `<figure class="demo" data-demo="${arg}"><figcaption>${inline(inner.trim())}</figcaption></figure>`;
    if (kind === 'theorem') return `<section class="theorem"><h2>${inline(arg)}</h2>${blocks(inner)}</section>`;
    if (kind === 'precise') return `<details><summary>How a mathematician would write it</summary>${blocks(inner)}</details>`;
    if (kind === 'recap') return `<section class="recap"><h2>Take away</h2>${blocks(inner)}</section>`;
    if (kind === 'quiz') return `<section class="quiz"><h2>Check yourself</h2>${quiz(inner)}</section>`;
    throw Error('unknown block ' + kind);
  }).join('\n');
}
function parse(file) {
  const [, head, src] = fs.readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  return { ...Object.fromEntries(head.split('\n').map(l => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()])), src };
}
const lessons = fs.readdirSync('lessons').filter(f => /^\d.*\.md$/.test(f)).sort().map((f, i) =>
  ({ ...parse('lessons/' + f), n: i + 1, slug: f.replace('.md', '') }));
const page = ({ title, desc, main, cls = '', scripts = '' }) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<link rel="icon" href="assets/icon.svg"><link rel="stylesheet" href="assets/style.css"></head>
<body class="${cls}"><a class="skip" href="#main">Skip to content</a>
<header class="top"><a class="brand" href="index.html">Mathify</a><nav aria-label="Site"><a href="index.html#lessons">Lessons</a><a href="glossary.html">Glossary</a></nav></header>
${main}
<script src="assets/site.js" defer></script>${scripts}</body></html>`;
const list = (cur, brief) => PARTS.map(([name, blurb], p) => `<section class="part"><div><h${brief ? 2 : 3}>${name}</h${brief ? 2 : 3}>${brief ? '' : `<p>${blurb}</p>`}</div>
<ol>${lessons.filter(l => +l.part === p + 1).map(l => `<li value="${l.n}"><a href="${l.slug}.html" data-lesson="${l.slug}"${cur === l.n ? ' aria-current="page"' : ''}><span class="n">${l.n}</span><span class="t">${esc(l.title)}</span>${brief ? '' : `<span class="b">${esc(l.blurb)}</span>`}</a></li>`).join('')}</ol></section>`).join('\n');

fs.rmSync('docs', { recursive: true, force: true });
fs.cpSync('assets', 'docs/assets', { recursive: true });
fs.writeFileSync('docs/.nojekyll', '');
const surface = '<script src="assets/surface.js" defer></script>';
fs.writeFileSync('docs/index.html', page({
  title: 'Mathify: algebraic geometry in plain language', cls: 'home', scripts: surface,
  desc: 'A free course on the great theorems of algebraic geometry for people who are not mathematicians.',
  main: `<main id="main"><section class="hero"><div class="surface" data-surface></div><div class="say">
<h1>Every equation is hiding a shape</h1>
<p>Learn the great theorems of algebraic geometry in ${lessons.length} short lessons. You need no background beyond knowing what <span class="m"><i>x</i></span> stands for.</p>
<p><a class="go" href="${lessons[0].slug}.html" data-resume>Start with lesson 1</a></p></div>
<p class="cap">This surface comes from one equation. Exactly 27 straight lines lie on it, and <a href="${lessons.find(l => l.src.includes('demo surface')).slug}.html">lesson ${lessons.find(l => l.src.includes('demo surface')).n}</a> explains why. Drag to turn it.</p></section>
<section class="key"><p><strong class="a">Blue is always an equation.</strong> <strong class="g">Pink is always a shape.</strong> The whole subject is a dictionary between the two, and the colours stay the same in every lesson.</p></section>
<section id="lessons" class="all"><h2>The lessons</h2><p>Take them in order. Each one uses only what came before it.</p>${list(0, false)}</section></main>` }));
for (const [i, l] of lessons.entries()) {
  const prev = lessons[i - 1], next = lessons[i + 1];
  fs.writeFileSync(`docs/${l.slug}.html`, page({
    title: `${l.title} | Mathify`, desc: l.blurb, cls: 'lesson',
    scripts: (l.src.includes('demo surface') ? surface : '') + '<script src="assets/demos.js" defer></script>',
    main: `<div class="wrap"><nav class="side" aria-label="Lessons">${list(l.n, true)}</nav>
<main id="main" data-slug="${l.slug}"><p class="where">Lesson ${l.n} of ${lessons.length}</p><h1>${esc(l.title)}</h1>
${body(l.src)}
<nav class="step" aria-label="Next and previous">${next ? `<a class="go" href="${next.slug}.html" data-finish>Finish and go to “${esc(next.title)}”</a>` : `<a class="go" href="index.html#lessons" data-finish>Finish the course</a>`}
${prev ? `<a href="${prev.slug}.html">Back to “${esc(prev.title)}”</a>` : ''}</nav></main></div>` }));
}
const g = parse('lessons/glossary.md');
const refs = s => s.replace(/\(lesson (\d+)\)/g, (_, n) => `([lesson ${n}](${lessons[n - 1].slug}.html))`);
fs.writeFileSync('docs/glossary.html', page({ title: 'Glossary | Mathify', desc: g.blurb, cls: 'gloss', main:
  `<main id="main"><h1>Glossary</h1><p>${inline(g.blurb)}</p><dl>${g.src.trim().split(/\n\s*\n/).map(e => {
    const [t, ...d] = e.split('\n'); return `<div><dt>${inline(t)}</dt><dd>${inline(refs(d.join(' ')))}</dd></div>`; }).join('')}</dl></main>` }));
console.log(`Built ${lessons.length} lessons into docs/`);
