// Turns lessons/<course>/*.md into a static site in docs/. No dependencies: `node build.mjs`
import fs from 'node:fs';
import { problems, checked, general } from './lessons/problems/problems.mjs';
const COURSES = [
  { id: 'geometry', prefix: '', home: 'algebraic-geometry.html', gloss: 'glossary.html', open: '36-open-problems.html', name: 'Algebraic geometry',
    head: 'Every equation is hiding a shape', lead: 'Learn the great theorems of algebraic geometry in N short lessons. You need no background beyond knowing what $x$ stands for.',
    pitch: 'Equations draw shapes, and shapes explain equations. Start with a circle and end with Fermat’s Last Theorem and mirror symmetry.',
    art: 'data-surface', cap: 'This surface comes from one equation. Exactly 27 straight lines lie on it, and [lesson 20](20-twenty-seven-lines.html) explains why. Drag to turn it.',
    key: '**{a:Blue is always an equation.}** **{g:Pink is always a shape.}** The whole subject is a dictionary between the two, and the colours stay the same in every lesson.',
    parts: [
  ['Shapes from equations', 'What the subject is about, starting from a circle.', 'Everything later rests on one habit: seeing an equation and a shape as the same thing.'],
  ['Counting where shapes meet', 'Repairing the rules until the count always comes out right.', 'Knowing how many answers to expect is often worth more than one answer. Robots, cameras and codes rely on such counts.'],
  ['The dictionary', 'Translating between equations and shapes, in both directions.', 'This is where pictures become proofs. Once the dictionary is exact, a computer can work with shapes.'],
  ['Corners, holes and arithmetic', 'What makes one curve different from another.', 'Two numbers, dimension and genus, decide most of what a curve can do. Secure messages depend on this part too.'],
  ['The famous summits', 'Celebrated theorems, now within reach.', 'Here the pieces come together, and holes turn out to control fractions. Fermat’s Last Theorem is one of the results.'],
  ['Modern tools', 'How today’s geometers glue, cover and collect shapes.', 'These tools were invented to solve problems that had resisted for centuries. Number theory and physics now use them every day.'],
  ['The living frontier', 'Recent breakthroughs, and what nobody knows yet.', 'This is mathematics in motion, with ideas from physics, prizes still to be won, and results from this very year.'],
] },
  { id: 'topology', prefix: 'topology-', home: 'algebraic-topology.html', gloss: 'topology-glossary.html', open: 'topology-35-open-questions.html', name: 'Algebraic topology',
    head: 'What survives when you stretch', lead: 'Learn the great theorems of algebraic topology in N short lessons, from rubber shapes to homology, homotopy and beyond. No background needed.',
    pitch: 'Bend a shape, stretch it, squash it. Something always stays the same, and algebra can catch it. Start with seven bridges and end with exotic spheres.',
    art: 'data-hopf', cap: 'Every circle here is linked with every other. This is the Hopf fibration, and [lesson 25](topology-25-hopf-fibration.html) explains it. Drag to turn it.',
    key: '**{g:Pink is always a shape.}** **{a:Blue is always algebra}**: the numbers and groups that describe it. Topology turns the first into the second, and the colours stay the same in every lesson.',
    parts: [
      ['Rubber shapes', 'What stays the same when everything may be stretched.', 'You learn to ask what really matters about a shape. A single number already sorts all closed surfaces.'],
      ['Homotopy: the language of loops', 'Learning about a shape by walking round it.', 'Here shapes get an algebra of their own for the first time. It settles questions about knots, coffee and markets.'],
      ['Homology: counting holes', 'Turning holes of every size into numbers.', 'Homology can be computed, so it is the part most used outside mathematics: in data, networks and physics.'],
      ['Higher homotopy', 'Wrapping spheres around spheres.', 'It is the deepest way to compare shapes, and it holds surprises even for the plain sphere. Quantum physics needs it.'],
      ['The living frontier', 'Modern theories, real data, and what nobody knows yet.', 'The two theories join into one. They explain new materials and patient data, and lead to problems that are being solved right now.'],
    ] },
  { id: 'differential', prefix: 'differential-', home: 'differential-geometry.html', gloss: 'differential-glossary.html', open: 'differential-35-open-problems.html', name: 'Differential geometry',
    head: 'How bent is the world?', lead: 'Learn the great theorems of differential geometry in N short lessons, from a bend in the road to curved space and black holes. No background needed.',
    pitch: 'Measure how things bend, from a path to a pizza slice to the universe. Start with the circle that fits best and end with gravity and hidden dimensions.',
    art: 'data-bend', cap: 'This surface bends without stretching. An ant living on it would notice nothing, and [lesson 11](differential-11-theorema-egregium.html) explains why. Drag to turn it.',
    key: '**{g:Pink is always a shape.}** **{a:Blue is always a measurement}**: lengths, angles and curvature. This subject finds out how much the second tells about the first, and the colours stay the same in every lesson.',
    parts: [
      ['Bending lines', 'How to measure a bend, and what the bends add up to.', 'One number, curvature, already tells engineers how to build a road. It also gives the first hint that small pieces know about the whole.'],
      ['Bending surfaces', 'Bowls, saddles, maps and soap films.', 'Here you meet the most surprising theorem in the course: curvature can be felt from the inside. It explains maps, roofs and pizza.'],
      ['Straight lines on curved surfaces', 'Walking straight ahead where nothing is flat.', 'Triangles and arrows become instruments for measuring a world. The high point joins bending to holes.'],
      ['Worlds without an outside', 'Geometry in any dimension, with nothing around it.', 'Our universe has no outside that we could look from. This part builds the language for such worlds, and physics speaks it.'],
      ['Curvature shapes the world', 'What local bending says about the whole.', 'Gravity, the Poincaré conjecture and the notes of a drum all follow from one question: what does curvature force a world to be?'],
      ['The living frontier', 'Forces, motion, hidden dimensions and open problems.', 'Geometry and physics meet here, and each has solved problems for the other. Some questions were answered this very year.'],
    ] },
  { id: 'graphs', prefix: 'graph-', home: 'algebraic-graph-theory.html', gloss: 'graph-glossary.html', open: 'graph-34-open-problems.html', name: 'Algebraic graph theory',
    head: 'What a network can tell you', lead: 'Learn the great theorems of algebraic graph theory in N short lessons, from dots and lines to search engines, perfect networks and quantum walks. No background needed.',
    pitch: 'Every network has its own notes, like a drum. Learn to read them, and you can find its weak spots, rank its members and prove that some networks cannot exist.',
    art: 'data-net', cap: 'The dots of this network swing in two of its own patterns. [Lesson 7](graph-07-eigenvalues.html) explains what that means. Drag to turn it.',
    key: '**{g:Pink is always a network}** or a part of it. **{a:Blue is always algebra}**: tables, eigenvalues and polynomials. This subject asks the second about the first, and the colours stay the same in every lesson.',
    parts: [
      ['Networks and tables', 'Dots, lines, trees and symmetry.', 'Friendships, molecules and the internet all become the same kind of thing here, and a simple table lets a computer calculate with it.'],
      ['The notes of a network', 'Eigenvalues, and what they give away.', 'A handful of numbers can count triangles, rank web pages and prove that something is impossible. This is the heart of the course.'],
      ['Flow', 'Heat, electricity and random walks.', 'Whatever moves through a network obeys one table. It shows how fast news spreads and where the network would break.'],
      ['Perfect order', 'Networks with strict rules, codes and secret geometry.', 'Algebra decides which perfect networks can exist at all. The same methods repair damaged messages.'],
      ['Strong networks and polynomials', 'The best connections, and formulas that count.', 'Cheap networks that do not break are wanted everywhere. The polynomials that helped to find them also describe knots and magnets.'],
      ['The living frontier', 'Quantum walks, thin copies and open problems.', 'Networks are getting larger and computers stranger. Here you see what is being worked on, and what was announced this very year.'],
    ] },
  { id: 'mirzakhani', prefix: 'mirzakhani-', home: 'mirzakhani.html', gloss: 'mirzakhani-glossary.html', open: 'mirzakhani-28-open-problems.html', name: 'The ideas of Maryam Mirzakhani', nav: 'Maryam Mirzakhani',
    desc: 'A free course that explains the theorems for which Maryam Mirzakhani received the Fields Medal, step by step and without any background.',
    head: 'The shapes of Maryam Mirzakhani', lead: 'Understand the theorems behind her Fields Medal in N short lessons, from a rubber band on a pretzel to the magic wand theorem. No background needed.',
    pitch: 'She counted loops on one surface by looking at the space of all surfaces. Follow her three great ideas, step by step, to the theorems that won the Fields Medal.',
    art: 'data-pretzel', cap: 'Three loops cut this surface into two pairs of pants. [Lesson 6](mirzakhani-06-pairs-of-pants.html) explains why she needed them. Drag to turn it.',
    key: '**{g:Pink is always a shape}**: surfaces, loops and paths. **{a:Blue is always a number}** or a formula, such as a length, a volume or a count. Her great art was to turn one into the other, and the colours stay the same in every lesson.',
    parts: [
      ['Surfaces and loops', 'Holes, saddles, rubber bands and trousers.', 'These are the things she drew on her large sheets of paper. With them you can follow everything that comes later.'],
      ['The space of all shapes', 'A map on which every point is a surface.', 'This change of viewpoint is behind all her work: do not study one shape, study all of them at once.'],
      ['First idea: volumes', 'How large is the space of shapes?', 'She found a way to measure these spaces exactly. On the way she proved a famous conjecture from physics once more.'],
      ['Second idea: counting', 'How many simple loops are there?', 'This is her best-known theorem. To count on one surface, she travels through all of them.'],
      ['Third idea: motion', 'Earthquakes, billiards and the magic wand.', 'What happens to a shape that changes forever? The answer was expected to be wild. She proved that it is tidy.'],
      ['Her legacy', 'What grew from it, and what is still open.', 'Her ideas are at work in physics and geometry today. Some of her questions are still waiting.'],
    ] },
  { id: 'continuum', prefix: 'continuum-', home: 'continuum-hypothesis.html', gloss: 'continuum-glossary.html', open: 'continuum-30-open-problems.html', name: 'The continuum hypothesis', nav: 'Continuum hypothesis',
    desc: 'A free course on the continuum hypothesis, from pairing and Hilbert’s hotel to the proofs of Gödel and Cohen, without any background.',
    head: 'Is there an infinity in between?', lead: 'Understand the first problem on Hilbert’s famous list in N short lessons, from a hotel that is always full to the worlds of Gödel and Cohen. No background needed.',
    pitch: 'There are more points on a line than whole numbers. Is there a size in between? Find out why the rules of mathematics cannot answer this, and how anyone could prove that.',
    art: 'data-paths', cap: 'This tree has only as many forks as there are whole numbers, but it has as many paths as a line has points. [Lesson 6](continuum-06-the-diagonal.html) shows why that is more. Drag to follow other paths.',
    key: '**{g:Pink is always a collection}**: a list, a set, a line or a whole world. **{a:Blue is always a size}**, or what the rules say about it. The course asks how the two belong together, and the colours stay the same in every lesson.',
    parts: [
      ['Counting without numbers', 'Partners, a full hotel and endless lists.', 'Before you can compare infinities, you need a fair way to compare. It is simpler than counting, and it leads to surprises at once.'],
      ['Larger than infinite', 'Cantor’s diagonal and what follows from it.', 'Here you meet the first proof that there is more than one infinity. Its trick is used to this day to find the limits of computers.'],
      ['The hypothesis', 'A ladder of sizes, and the question on which rung the line stands.', 'Now the great question can be asked precisely. You also see why Cantor was so sure of the answer.'],
      ['The rules and their limits', 'What a proof is, and how to show that there is none.', 'Whoever wants to prove that something is unprovable must know the rules and look at them from outside.'],
      ['Two worlds', 'Gödel’s tidy world, and Cohen’s world with new numbers.', 'This is the heart of the course: the complete idea of the proof that the question cannot be decided.'],
      ['The search goes on', 'Strange consequences, new rules and open problems.', 'The old rules are silent. Should there be new ones? Mathematicians argue about this today, with good reasons on several sides.'],
    ] },
  { id: 'surfaces', prefix: 'surface-', home: 'topological-graph-theory.html', gloss: 'surface-glossary.html', open: 'surface-32-open-problems.html', name: 'Topological graph theory', nav: 'Topological graph theory',
    desc: 'A free course on topological graph theory, from three houses and three wells to maps on surfaces with holes and the proofs of 2026, without any background.',
    head: 'What can be drawn without crossings?', lead: 'Understand how networks and surfaces belong together in N short lessons, from five dots on a sheet of paper to maps on rings and the discoveries of 2026. No background needed.',
    pitch: 'Five dots on paper cannot all be joined without crossings. On a ring even seven can. Follow this puzzle to the four colour theorem and to questions that are still open.',
    art: 'data-seven', cap: 'This ring has only seven countries, and each touches all the others. So it needs seven colours, while four are enough on paper. [Lesson 11](surface-11-on-a-ring.html) explains why. Drag to turn it.',
    key: '**{g:Pink is always the thing itself}**: a network, a map or a surface. **{a:Blue is always a number}** that you count, such as dots, colours or handles. The course shows how counting reveals the surface, and the colours stay the same in every lesson.',
    parts: [
      ['Drawing without crossings', 'Five dots, three wells and the one count that decides everything.', 'With one simple count you can prove that something is impossible, however long others may try. All later parts build on it.'],
      ['Maps and colours', 'Twins, chains and the four colour theorem.', 'The question of the four colours drove the field for over a century. You will see how its proof works, and what was added in 2026.'],
      ['Other surfaces', 'Rings, one-sided worlds and drawings without a picture.', 'What fails on paper may work on a ring. Here you learn to calculate how many holes a network needs.'],
      ['Maps on surfaces with holes', 'Heawood’s formula and the 78 years until its proof.', 'It is the most beautiful success of the field: one formula for all surfaces, with a single exception.'],
      ['Networks inside networks', 'Shrinking, finite lists and links in space.', 'Behind every impossible drawing there is a culprit. That this is true for every surface is one of the deepest theorems about networks.'],
      ['At the frontier', 'Crossings, books, the Moon and what was proved in 2026.', 'The last part leads to today’s research. Several famous questions fell in 2026, and others are as open as ever.'],
    ] },
  { id: 'knots', prefix: 'knot-', home: 'knot-theory.html', gloss: 'knot-glossary.html', open: 'knot-32-open-problems.html', name: 'Knot theory', nav: 'Knot theory',
    desc: 'A free course on knot theory, from a loop of string to the Jones polynomial, DNA, four dimensions and the open questions of today, without any background.',
    head: 'When is a tangle really a knot?', lead: 'Understand knots in N short lessons, from a loop of string to formulas, DNA and the fourth dimension. No background needed.',
    pitch: 'Join the ends of a tangled string. Can it be undone without cutting? Follow this question to polynomials, to the DNA in your cells and into four dimensions.',
    art: 'data-knot', cap: 'The figure-eight knot. Unlike the trefoil it equals its own mirror image, as [lesson 8](knot-08-left-and-right.html) tells. Drag to turn it.',
    key: '**{g:Pink is always the thing itself}**: a string, a knot or the space around it. **{a:Blue is always a number}** or a formula that describes it. The course shows how formulas tell knots apart, and the colours stay the same in every lesson.',
    parts: [
      ['What a knot is', 'String, drawings, three moves and a table of billions.', 'Here a vague question about string becomes an exact one. Three moves on paper are enough to describe every motion.'],
      ['Telling knots apart', 'Colours, mirrors, braids and a dance with ropes.', 'Trying is no proof. You learn the first tools that show for certain that a knot can never be undone.'],
      ['Surfaces and the space around', 'Soap films, handles and the first knot formula.', 'Every knot is the edge of a surface. That explains why knots never cancel, and it leads to the formula of 1923.'],
      ['The new formulas', 'Cutting crossings, counting loops and the Jones polynomial.', 'In 1984 a simple count changed the field, settled questions that were a hundred years old, and tied knots to quantum physics.'],
      ['Geometry and four dimensions', 'Volumes, building plans for worlds and Conway’s knot.', 'Knots carry a geometry within them, and in four dimensions they behave quite differently. Here lie the deepest theorems of the course.'],
      ['Knots at work', 'Ropes, headphones, DNA, computers and open questions.', 'The last part shows where knots matter outside mathematics, and what nobody knows yet.'],
    ] },
  { id: 'combinatorics', prefix: 'combinatorics-', home: 'algebraic-combinatorics.html', gloss: 'combinatorics-glossary.html', open: 'combinatorics-33-open-problems.html', name: 'Algebraic combinatorics', nav: 'Algebraic combinatorics',
    desc: 'A free course on algebraic combinatorics, from clever counting to Young tableaux, symmetric functions, matroids and the open questions of today, without any background.',
    head: 'What do these numbers count?', lead: 'Learn the art of counting with algebra in N short lessons, from brackets and necklaces to numbers in boxes, lines in space and frozen corners. No background needed.',
    pitch: 'Fill a few boxes with numbers. This simple game explains symmetry, counts lines in space and says how long the best chain in a shuffled pack of cards is.',
    art: 'data-cubes', cap: 'Cubes stacked at random in a corner. Near the edges all is orderly, and the disorder keeps to a circle. [Lesson 29](combinatorics-29-stacks-of-cubes.html) explains why. Drag to turn it.',
    key: '**{g:Pink is always the thing you count}**: a path, a necklace, a shape made of boxes. **{a:Blue is always a number}** or a formula. The course asks why the two fit together, and the colours stay the same in every lesson.',
    parts: [
      ['Clever counting', 'Pairs, mirrors, coins and numbers split into pieces.', 'Whoever writes out lists soon gives up. With pairing, cancelling and formulas you can count things that nobody could ever list.'],
      ['Symmetry', 'Shuffles, necklaces and worlds that move.', 'When do two patterns count as the same? The answer leads to groups, and from there straight to shapes made of boxes.'],
      ['Numbers in boxes', 'Young tableaux, hooks, card games and a sliding puzzle.', 'This is the heart of the course. A game that a child can play turns out to be the key to symmetry and chance.'],
      ['Shapes that multiply', 'Schur polynomials, sums of tables and lines in space.', 'Shapes can be multiplied like numbers. The same rule then answers questions from algebra, physics and geometry.'],
      ['Order and shape', 'Teams, solids, free choice and rooms of mirrors.', 'Here counting meets geometry. The most celebrated proofs of recent years found the laws of a space where there is no space.'],
      ['The living frontier', 'Cubes, ice, clusters, colours and open questions.', 'The last part leads to today’s research, to a conjecture that fell in 2024, and to numbers of which nobody knows what they count.'],
    ] },
  { id: 'complex', prefix: 'complex-', home: 'complex-analysis.html', gloss: 'complex-glossary.html', open: 'complex-33-open-problems.html', name: 'Complex analysis',
    desc: 'A free course on complex analysis, from a number that means a quarter turn to residues, wings, the zeta function and the open questions of today, without any background.',
    head: 'One small rule, endless consequences', lead: 'Learn complex analysis in N short lessons, from a number that means a quarter turn to wings, fractals and the secret of the primes. No background needed.',
    pitch: 'Give numbers a second direction, and hard questions become easy. Paint functions, walk around their gaps, and find out why a tiny piece already knows the whole.',
    art: 'data-gamma', cap: 'The landscape of the gamma function, which continues the factorials to the whole plane. [Lesson 28](complex-28-the-factorial-of-a-half.html) explains the chimneys. Drag to turn it.',
    key: '**{g:Pink is always a shape}**: a path, a region, a surface. **{a:Blue is always a number}** or a formula. Only in the paintings of functions do all colours take part, and lesson 6 gives you the key to them.',
    parts: [
      ['Numbers that turn', 'A page of numbers, the most famous formula and a point at infinity.', 'Multiplying becomes turning. This one picture replaces a whole collection of rules, and it is why engineers love these numbers.'],
      ['Functions as pictures', 'Paintings, bent grids and a car park without end.', 'You learn to see functions with four dimensions. And you meet the one small demand from which everything else follows.'],
      ['Walking and adding up', 'Paths, loops and the number that appears every time.', 'Cauchy’s theorem carries the whole field. After it you know that the edge of a region already contains everything inside.'],
      ['What follows from it', 'No summits, no surprises, and poles that give themselves away.', 'Here the harvest comes in: every polynomial has a zero, and sums that looked hopeless can be done in three lines.'],
      ['Shapes', 'Heat, wings, Riemann’s disc and touching circles.', 'Holomorphic functions bend shapes without changing an angle. With them one can calculate with heat, voltage and air.'],
      ['Great functions and open questions', 'Factorials, primes, wallpaper, fractals and what nobody knows.', 'Some functions are so rich that people have studied them for centuries. The last part leads up to what was proved in 2026.'],
    ] },
  // Thirty-two short courses in one: each part has its own page, and lessons are numbered within the part.
  { id: 'problems', prefix: 'problem-', home: 'great-problems.html', gloss: 'problem-glossary.html', open: 'problem-status.html', name: 'Thirty-two great problems', nav: 'Great problems', mini: true,
    desc: 'Thirty-two short courses that explain thirty-two great mathematical problems for which solutions were announced in 2026, without any background.',
    head: '32 great problems, 32 short courses', lead: 'In 2026 AI models announced solutions to some of the most famous problems in mathematics. Find out what the problems are about, how the proofs go, and what has really been checked.',
    pitch: 'In 2026 AI models announced solutions to some of the most famous problems in mathematics. Thirty-two short courses explain what they are about and what has been checked.',
    art: 'data-tiles', cap: 'However you turn the stick, its ends never have the same colour. The course on [colouring the plane](@1.3) explains why. Drag to turn it.',
    key: '**{g:Pink is always the thing itself}**: a shape, a network or a pattern. **{a:Blue is always a number}** or a formula that describes it. The colours stay the same in every lesson.',
    parts: problems.map(p => [p.name, p.ask, p.why]) },
];
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const math = s => '<span class="m">' + esc(s)
  .replace(/\^\{([^}]*)\}|\^(\S)/g, (_, a, b) => `⟦${a ?? b}⟧`)
  .replace(/_\{([^}]*)\}|_(\S)/g, (_, a, b) => `⟪${a ?? b}⟫`)
  .replace(/&(?:amp|lt|gt);|deg|dim|Spec|max|limsup|lim|log|exp|sin|cos|arg|Res|[A-Za-zℓ]/g, c => c.length > 1 ? c : `<i>${c}</i>`)
  .replace(/-/g, '−').replace(/\*/g, '·')
  .replace(/⟦/g, '<sup>').replace(/⟧/g, '</sup>').replace(/⟪/g, '<sub>').replace(/⟫/g, '</sub>') + '</span>';
const at = (p, k) => { const l = COURSES.find(c => c.mini).lessons.find(l => +l.part === p && l.k === k); if (!l) throw Error(`no lesson ${p}.${k}`); return l; }; // links such as [text](@4.1)
const inline = s => {
  const held = []; // maths is set aside first, so colours and emphasis can wrap around it
  return esc(s.replace(/\$([^$]+)\$/g, (_, m) => `\u0001${held.push(math(m)) - 1}\u0002`))
    .replace(/\{([ga]):([^}]+)\}/g, '<span class="$1">$2</span>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, u) => `<a href="${u.replace(/^@(\d+)\.(\d+)$/, (_, p, k) => at(+p, +k).slug + '.html')}">${t}</a>`)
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
const anchor = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function body(src) {
  return src.split(/^(:::[\s\S]*?^:::)$/m).map(p => {
    const m = p.match(/^::: ?(\w+) ?(.*)\n([\s\S]*?):::$/);
    if (!m) return p.trim() ? blocks(p) : '';
    const [, kind, arg, inner] = m;
    if (kind === 'demo') return `<figure class="demo" data-demo="${arg}"><figcaption>${inline(inner.trim())}</figcaption></figure>`;
    if (kind === 'theorem') return `<section class="theorem" id="${anchor(arg)}"><h2>${inline(arg)}</h2>${blocks(inner)}</section>`;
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
for (const c of COURSES) c.pages = [[c.prefix + 'theorems.html', 'Theorems'], [c.prefix + 'applications.html', 'Uses'], [c.open, c.mini ? 'What is checked' : 'Open problems'], [c.gloss, 'Glossary']];
for (const c of COURSES) c.lessons = fs.readdirSync('lessons/' + c.id).filter(f => /^\d.*\.md$/.test(f)).sort().map((f, i) =>
  ({ ...parse(`lessons/${c.id}/${f}`), n: i + 1, slug: c.prefix + f.replace('.md', '') }));
for (const c of COURSES) for (const l of c.lessons) l.k = c.mini ? c.lessons.filter(x => x.part === l.part && x.n <= l.n).length : l.n; // the number shown
// lessons/<course>/extras.md: for each lesson, why it matters and further theorems ("+ Name | statement | what it does")
for (const c of COURSES) {
  for (const e of fs.readFileSync(`lessons/${c.id}/extras.md`, 'utf8').split(/^@ /m).slice(1)) {
    const [n, why, ...rest] = e.trim().split('\n').filter(Boolean), l = c.lessons[n - 1];
    l.why = why; l.extra = rest.map(r => { const x = r.replace(/^\+ /, '').split(' | '); if (x.length !== 3) throw Error('bad extra: ' + r); return x; });
  }
  for (const l of c.lessons) {
    if (!l.why) throw Error('no "why" for ' + l.slug);
    l.main = [...l.src.matchAll(/^::: theorem (.*)\n([\s\S]*?)^:::$/gm)].map(m => [m[1], m[2].trim().split('\n\n')[0]]);
  }
}
const lessonBody = l => {
  const at = l.src.search(/^::: quiz/m), [a, b] = [l.src.slice(0, at), l.src.slice(at)];
  const more = l.extra.length ? `<section class="also"><h2>Also worth knowing</h2>${l.extra.map(([t, s, u]) => `<div class="fact" id="${anchor(t)}"><h3>${inline(t)}</h3><p>${inline(s)}</p><p class="use">${inline(u)}</p></div>`).join('')}</section>` : '';
  return `${body(a)}${more}<section class="matters"><h2>Why it matters</h2><p>${inline(l.why)}</p></section>${body(b)}`;
};
const page = ({ title, desc, main, cls = '', scripts = '', course }) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<link rel="icon" href="assets/icon.svg"><link rel="stylesheet" href="assets/style.css"></head>
<body class="${cls}"><a class="skip" href="#main">Skip to content</a>
<header class="top"><a class="brand" href="index.html">Mathify</a><nav aria-label="Site">${course
  ? `<a href="${course.home}">${course.nav || course.name}</a>${course.pages.map(([f, t]) => `<a href="${f}">${t}</a>`).join('')}` : `<a href="#courses">Courses</a><a href="great-problems.html">Great problems</a>`}</nav></header>
${main}
<script src="assets/site.js" defer></script>${scripts}</body></html>`;
const list = (c, cur, brief, only) => c.parts.map(([name, blurb, why], p) => only && only !== p + 1 ? '' : `<section class="part"><div><h${brief ? 2 : 3}>${name}</h${brief ? 2 : 3}>${brief ? '' : `<p>${blurb}</p><p class="partwhy"><strong>Why it matters.</strong> ${why}</p>`}</div>
<ol>${c.lessons.filter(l => +l.part === p + 1).map(l => `<li value="${l.k}"><a href="${l.slug}.html" data-lesson="${l.slug}"${cur === l.n ? ' aria-current="page"' : ''}><span class="n">${l.k}</span><span class="t">${esc(l.title)}</span>${brief ? '' : `<span class="b">${esc(l.blurb)}</span>`}</a></li>`).join('')}</ol></section>`).join('\n');
const js = f => `<script src="assets/${f}.js" defer></script>`;
const low = c => c.nav || c.name.toLowerCase(); // a person's name keeps its capitals
const figures = c => js('demos') + (c.id === 'geometry' ? '' : js('topology')) + (c.id === 'differential' ? js('curvature') : c.id === 'graphs' ? js('network') : c.id === 'mirzakhani' ? js('plot') + js('moduli') : c.id === 'continuum' ? js('plot') + js('infinity') : c.id === 'surfaces' ? js('plot') + js('embed') : c.id === 'knots' ? js('plot') + js('knots') : c.id === 'combinatorics' ? js('plot') + js('tableaux') : c.id === 'complex' ? js('plot') + js('contour') : c.mini ? js('plot') + js('problems') : ''); // each file builds on the one before
const start = (c, label) => `<a class="go" href="${c.lessons[0].slug}.html" data-resume="${c.lessons.map(l => l.slug).join(' ')}">${label}</a>`;

fs.rmSync('docs', { recursive: true, force: true });
fs.cpSync('assets', 'docs/assets', { recursive: true });
fs.writeFileSync('docs/.nojekyll', '');
// The front page: two groups, sorted by what you need to begin. The first course of each group is shown large.
const GROUPS = [
  ['Begin with string, dots and counting', 'These five start without a single formula. If you are not sure where to begin, begin with topology.', ['topology', 'knots', 'surfaces', 'graphs', 'combinatorics']],
  ['Begin with a formula', 'It is enough to know what a letter like <em>x</em> stands for. Everything else is explained on the way.', ['complex', 'geometry', 'differential', 'mirzakhani', 'continuum']],
];
const EASY = ['friends-and-strangers', 'tiles-without-repetition', 'egyptian-fractions', 'crossing-lines', 'colouring-the-plane', 'riemann-hypothesis'];
const tile = (id, big) => { const c = COURSES.find(c => c.id === id); return `<section class="tile${big ? ' big' : ''}"><div class="surface" ${c.art}></div><div class="about"><h3><a href="${c.home}">${c.name}</a></h3><p>${c.pitch}</p><p class="count" data-progress="${c.lessons.map(l => l.slug).join(' ')}">${c.lessons.length} lessons</p><p>${big ? start(c, 'Start with lesson 1') : start(c, 'Start with lesson 1').replace('class="go"', 'class="begin"')}</p></div></section>`; };
{
  const grouped = GROUPS.flatMap(g => g[2]).sort().join(), full = COURSES.filter(c => !c.mini), mini = COURSES.find(c => c.mini);
  if (grouped !== full.map(c => c.id).sort().join()) throw Error('every course needs a place on the front page');
  fs.writeFileSync('docs/index.html', page({
    title: 'Mathify: advanced mathematics in plain language', cls: 'hub', scripts: ['field', 'surface', 'demos', 'topology', 'curvature', 'network', 'plot', 'moduli', 'infinity', 'embed', 'knots', 'tableaux', 'contour', 'problems'].map(js).join(''),
    desc: 'Free courses on algebraic geometry, algebraic topology, differential geometry, complex analysis, algebraic graph theory, the work of Maryam Mirzakhani, the continuum hypothesis, topological graph theory, knot theory, algebraic combinatorics and thirty-two great problems for people who are not mathematicians.',
    main: `<main id="main"><section class="open" data-field><canvas role="img" aria-label="Pink and blue circles that cross at right angles everywhere"></canvas><button type="button" aria-label="First dot. Move it with the arrow keys."></button><button type="button" aria-label="Second dot. Move it with the arrow keys."></button>
<div class="say"><h1>Deep mathematics, told simply</h1><p>Free courses for curious people. Each starts from almost nothing and climbs, one short lesson at a time, to ideas that mathematicians work on today.</p><p class="first"><a class="go" href="#courses" data-last>Choose a course</a><a href="${mini.home}">I only have half an hour</a></p></div>
<p class="cap">Drag a yellow dot. Pink and blue always cross at right angles, and <a href="complex-08-no-angle-is-lost.html">this lesson</a> tells you why.</p></section>
<div id="courses">${GROUPS.map(([name, text, ids]) => `<section class="group"><h2>${name}</h2><p>${text}</p><div class="tiles">${ids.map((id, i) => tile(id, !i)).join('')}</div></section>`).join('')}</div>
<section class="half"><div class="surface" ${mini.art}></div><div><h2><a href="${mini.home}">${mini.name}</a></h2><p>${mini.pitch}</p><ul>${EASY.map(f => { const p = problems.find(p => p.file === f); if (!p) throw Error('no problem ' + f); return `<li><a href="${p.file}.html">${p.name}</a><span>${p.ask}</span></li>`; }).join('')}</ul><p><a class="go" href="${mini.home}#lessons">See all thirty-two</a></p></div></section>
<footer><p>Mathify is free and needs no account. Which lessons you have finished is stored only in your browser. The text and the figures are <a href="https://github.com/rostam/mathify">on GitHub</a>.</p></footer></main>` }));
}
const stand = (p, i) => `<dl class="stand"><div><dt>What is claimed</dt><dd>${p.claim}</dd></div><div><dt>Computer check</dt><dd>${p.lean}</dd></div><div><dt>People outside</dt><dd>${p.people}</dd></div><div><dt>Still open</dt><dd>${p.open}</dd></div><div><dt>Read more</dt><dd>${p.links.map(([t, u]) => `<a href="${esc(u)}">${t}</a>`).join(', ')}</dd></div></dl>`;
function miniHomes(c) {
  const of = i => c.lessons.filter(l => +l.part === i + 1), go = i => start({ lessons: of(i) }, 'Start with lesson 1');
  fs.writeFileSync('docs/' + c.home, page({ title: 'Thirty-two great problems in plain language | Mathify', cls: 'home', desc: c.desc, scripts: figures(c), course: c,
    main: `<main id="main"><section class="hero"><div class="surface" ${c.art}></div><div class="say"><h1>${c.head}</h1><p>${c.lead}</p><p><a class="go" href="#lessons">Choose a problem</a></p></div><p class="cap">${inline(c.cap)}</p></section>
<section class="key"><p>${inline(c.key)}</p></section>
<section id="lessons" class="all"><h2>The thirty-two problems</h2><p>Problems 1 to 10 go from the gentlest to the most demanding. Problems 11 to 32 were added later, and 11, 12, 16, 17, 21, 23, 26, 31 and 32 are good places to start. Each course has ${of(0).length} short lessons and can be read on its own.</p><p>You can also look things up: <a href="${c.pages[0][0]}">all the theorems</a>, <a href="${c.pages[1][0]}">what they are good for</a>, and <a href="${c.open}">what has been checked</a>.</p>
<ol class="ten">${problems.map((p, i) => `<li><h3><a href="${p.file}.html">${p.name}</a></h3><p class="ask">${p.ask}</p><p class="so">${p.short}</p></li>`).join('')}</ol></section></main>` }));
  problems.forEach((p, i) => fs.writeFileSync(`docs/${p.file}.html`, page({ title: `${p.name} in plain language | Mathify`, desc: p.lead, cls: 'mini', course: c,
    main: `<main id="main"><h1>${p.name}</h1><p class="where">${p.formal}</p><p class="lead">${p.lead}</p><p>${p.why}</p><p>${go(i)}</p>
<h2>The lessons</h2><ol class="five">${of(i).map(l => `<li><a href="${l.slug}.html" data-lesson="${l.slug}"><span class="n">${l.k}</span><span class="t">${esc(l.title)}</span><span class="b">${esc(l.blurb)}</span></a></li>`).join('')}</ol>
<h2>Where things stand</h2><p>${p.short} Last looked at on ${p.checked || checked}.</p>${stand(p)}
<nav class="step" aria-label="Other problems">${problems[i + 1] ? `<a href="${problems[i + 1].file}.html">Next problem: ${problems[i + 1].name}</a>` : ''}<a href="${c.home}#lessons">All thirty-two problems</a></nav></main>` })));
  fs.writeFileSync('docs/' + c.open, page({ title: 'What has been checked | Mathify', desc: 'Where each of the thirty-two problems stands: what is claimed, what computers have checked and what people outside have said.', cls: 'gloss', course: c,
    main: `<main id="main"><h1>What has been checked</h1><p>A proof on a website is not yet a theorem. This page says for each of the thirty-two problems what is claimed, what a computer has checked, and what people outside the company have said. It shows how things stood on <strong>${checked}</strong>. Problems 31 and 32 were added on <strong>29 December 2026</strong>.</p>
<h2>Three kinds of checking</h2><p><strong>A computer</strong> can check every single step of a proof if it is written in a language such as Lean. That is very reliable for the steps. It does not tell you whether the statement in the computer says what people mean.</p><p><strong>Experts</strong> read a proof, explain it in their own words or find another one. That shows whether the idea is understood.</p><p><strong>Journals</strong> have proofs reviewed, which often takes a year or more. None of the papers on this page had been published in a journal by that date, as far as we could find.</p>
<h2>Who wrote the proofs?</h2><p>Most of the papers here come from OpenAI’s collection. OpenAI says that an AI model it has not released wrote them, and calls them raw research data and not polished papers. It has withdrawn three papers from the collection because of a mistake. None of the three is used here. For some problems Anthropic, the maker of the AI model Claude, has announced proofs of its own.</p><p>Many mathematicians have criticised how the papers were released, and that many of them are hard to read. Others see it as a great moment. Both belong to the story.</p><p>One more thing you should know: Claude also helped to write this course. So please follow the links and judge for yourself.</p><p>Sources for all thirty-two: ${general.map(([t, u]) => `<a href="${u}">${t}</a>`).join(', ')}.</p>
${problems.map((p, i) => `<h2 id="${p.file}"><a href="${p.file}.html">${p.name}</a></h2><p>${p.short}</p>${stand(p)}`).join('')}</main>` }));
}
for (const c of COURSES) {
  const { lessons } = c;
  if (c.mini) miniHomes(c); else fs.writeFileSync('docs/' + c.home, page({
    title: `${c.name} in plain language | Mathify`, cls: 'home', desc: c.desc || `A free course on the great theorems of ${low(c)} for people who are not mathematicians.`,
    scripts: c.id === 'geometry' ? js('surface') : figures(c), course: c,
    main: `<main id="main"><section class="hero"><div class="surface" ${c.art}></div><div class="say">
<h1>${c.head}</h1><p>${inline(c.lead.replace('N', lessons.length))}</p><p>${start(c, 'Start with lesson 1')}</p></div>
<p class="cap">${inline(c.cap)}</p></section>
<section class="key"><p>${inline(c.key)}</p></section>
<section id="lessons" class="all"><h2>The lessons</h2><p>Take them in order. Each one builds on what came before it.</p><p>You can also look things up: ${`<a href="${c.pages[0][0]}">all the theorems</a>, <a href="${c.pages[1][0]}">what it is used for</a>, and <a href="${c.pages[2][0]}">what is still open</a>`}.</p>${list(c, 0, false)}</section></main>` }));
  for (const [i, l] of lessons.entries()) {
    const near = j => lessons[j] && (!c.mini || lessons[j].part === l.part) ? lessons[j] : undefined, prev = near(i - 1), next = near(i + 1), p = c.mini && problems[l.part - 1], end = p ? `${p.file}.html` : `${c.home}#lessons`;
    fs.writeFileSync(`docs/${l.slug}.html`, page({
      title: `${l.title} | Mathify`, desc: l.blurb, cls: 'lesson', course: c,
      scripts: (l.src.includes('demo surface') ? js('surface') : '') + figures(c) + (l.slug.startsWith('problem-31-') ? js('snaky') : ''),
      main: `<div class="wrap"><nav class="side" aria-label="Lessons">${list(c, l.n, true, p && +l.part)}${p ? `<p class="back"><a href="${c.home}#lessons">All thirty-two problems</a></p>` : ''}</nav>
<main id="main" data-slug="${l.slug}"><p class="where">${p ? `<a href="${end}">${p.name}</a>, lesson ${l.k} of ${lessons.filter(x => x.part === l.part).length}` : `Lesson ${l.n} of ${lessons.length}`}</p><h1>${esc(l.title)}</h1>
${!p && l.part !== prev?.part ? `<p class="opens"><strong>Part ${l.part} starts here: ${c.parts[l.part - 1][0]}.</strong> ${c.parts[l.part - 1][2]}</p>` : ''}
${lessonBody(l)}
<nav class="step" aria-label="Next and previous">${next ? `<a class="go" href="${next.slug}.html" data-finish>Finish and go to “${esc(next.title)}”</a>` : `<a class="go" href="${end}" data-finish>Finish the course</a>`}
${prev ? `<a href="${prev.slug}.html">Back to “${esc(prev.title)}”</a>` : ''}</nav></main></div>` }));
  }
  const entry = l => ([t, s, u]) => `<div><dt><a href="${l.slug}.html#${anchor(t)}">${inline(t)}</a></dt><dd>${inline(s)}${u ? ` <span class="use">${inline(u)}</span>` : ''} <span class="from">Lesson ${c.mini ? `${l.part}.${l.k}` : l.n}</span></dd></div>`;
  const total = lessons.reduce((s, l) => s + l.main.length + l.extra.length, 0);
  fs.writeFileSync('docs/' + c.pages[0][0], page({ title: `${c.mini ? 'Theorems behind thirty-two great problems' : c.nav ? `Theorems in the course “${c.name}”` : 'Theorems of ' + low(c)} | Mathify`, desc: `The important theorems and lemmas of ${c.mini ? 'thirty-two great problems' : low(c)} in plain language.`, cls: 'gloss', course: c, main:
    `<main id="main"><h1>${c.mini ? 'The theorems of the thirty-two courses' : c.nav ? 'The theorems of this course' : 'The theorems of ' + low(c)}</h1><p>All ${total} results${c.mini ? '' : ' in the course'}, in plain words.${c.mini ? ` Some were only announced in 2026. The page on <a href="${c.open}">what has been checked</a> says how certain they are.` : ''} A <em>lemma</em> is a helper: a small theorem that is proved so that it can be used in larger proofs. Some lemmas end up more famous than the theorems they helped.</p>${c.parts.map(([n, , why], p) =>
      `<h2>${n}</h2><p>${why}</p><dl>${lessons.filter(l => +l.part === p + 1).map(l => [...l.main, ...l.extra].map(entry(l)).join('')).join('')}</dl>`).join('')}</main>` }));
  const u = parse(`lessons/${c.id}/applications.md`);
  const link = s => c.mini ? s : s.replace(/\blessons? (\d+(?:(?:, | and )\d+)*)/g, (m, ns) => /geometry\.html/.test(s.slice(Math.max(0, s.indexOf(m) - 160), s.indexOf(m))) ? m : m.replace(/\d+/g, n => `[${n}](${lessons[n - 1].slug}.html)`));
  fs.writeFileSync('docs/' + c.pages[1][0], page({ title: `${u.title} | Mathify`, desc: u.blurb, cls: 'lesson', course: c, scripts: figures(c), main:
    `<div class="wrap"><nav class="side" aria-label="Lessons">${c.mini ? `<section class="part"><h2>${c.name}</h2><ol>${problems.map((p, i) => `<li><a href="${p.file}.html"><span class="n">${i + 1}</span><span class="t">${p.name}</span></a></li>`).join('')}</ol></section>` : list(c, 0, true)}</nav><main id="main"><h1>${u.title}</h1>${body(link(u.src))}<nav class="step"><a class="go" href="${c.home}#lessons">${c.mini ? 'See all thirty-two problems' : 'See all the lessons'}</a></nav></main></div>` }));
  const g = parse(`lessons/${c.id}/glossary.md`);
  const refs = s => c.mini ? s.replace(/\(lesson (\d+)\.(\d+)\)/g, (_, p, k) => `([${problems[p - 1].name}, lesson ${k}](@${p}.${k}))`) : s.replace(/\(lesson (\d+)\)/g, (_, n) => `([lesson ${n}](${lessons[n - 1].slug}.html))`);
  fs.writeFileSync('docs/' + c.gloss, page({ title: `${c.nav || c.name} glossary | Mathify`, desc: g.blurb, cls: 'gloss', course: c, main:
    `<main id="main"><h1>${c.nav ? 'Glossary' : c.name + ' glossary'}</h1><p>${inline(g.blurb)}</p><dl>${g.src.trim().split(/\n\s*\n/).map(e => {
      const [t, ...d] = e.split('\n'); return `<div><dt>${inline(t)}</dt><dd>${inline(refs(d.join(' ')))}</dd></div>`; }).join('')}</dl></main>` }));
  console.log(`Built ${lessons.length} ${c.id} lessons`);
}
