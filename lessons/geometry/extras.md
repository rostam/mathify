@ 1
Every curve on a screen, from a letter to a car body, is stored as an equation. Moving between equation and shape is the skill everything else depends on.

@ 2
The degree is the first thing anyone asks about a curve. One small number already limits how the curve can bend, cross and meet others.
+ Turning keeps the degree | Turning, sliding or stretching a {g:curve} evenly never changes its {a:degree}. | So the degree belongs to the shape itself, not to the place where we drew the axes.

@ 3
Every design program combines simple shapes with "and" and "or". This lesson is the grammar that lets algebra do the same.

@ 4
It promises that no shape needs an endless description. Without that, no computer could work with shapes given by equations.
+ Dickson’s Lemma | In a list of {a:products of powers}, such as $x^2y$, where no entry is a multiple of an earlier one, the list must {a:end}. | This is the fact behind the game above. It also guarantees that the main algorithm of computer algebra always stops.

@ 5
It guarantees that a polynomial never runs out of solutions, as long as you search among the complex numbers. Engineers use those solutions to see whether a bridge or a circuit will settle down or shake.
+ Solutions come in mirror pairs | If a polynomial has only ordinary {a:real} coefficients, then its complex solutions come in {a:pairs}, $a + bi$ together with $a - bi$. | So a polynomial of odd degree always has at least one real solution.

@ 6
Cameras see the world this way: parallel rails meet at the horizon. The same plane is used to turn photographs into 3D models.
+ Desargues’ Theorem | Place two {g:triangles} so that the lines through matching corners meet in {g:one point}. Then the three places where matching sides meet lie on {g:one line}. | It is a rule of perspective drawing, and it needs no measuring at all.

@ 7
A count that jumps when you nudge something is useless. Multiplicity makes counts steady, and steady counts can be trusted.
+ The crossing inequality | If one curve passes $a$ times through a point and another passes $b$ times, their meeting there counts for {a:at least $a * b$}. | It tells you how much a sharp point uses up of the total in the next lesson.

@ 8
It tells you in advance how many answers to expect. Programs that solve equations for robots and cameras use such a count to know when they have found them all.
+ Bernstein’s Theorem (1975) | For two equations with typical coefficients, the number of solutions with no coordinate zero is an {a:area} calculated from {a:which powers occur}. | Bézout often counts too high for real problems, where many terms are missing. This count is sharper.

@ 9
It shows a deep pattern that holds with no measuring, only lines and crossings. It was one of the first theorems of a whole new kind of geometry.
+ Pappus’s Theorem | Take three points on each of {g:two lines} and join them crosswise. The three crossings lie on {g:one line}. | It is Pascal’s theorem for a conic that has fallen apart into two lines, and it is about 1700 years old.
+ The Cayley–Bacharach Theorem | If two cubics meet in {a:nine} points, every cubic through {a:eight} of them also passes through the {a:ninth}. | It proves Pascal’s theorem, and also the hard law of adding points in lesson 18.

@ 10
It replaces a list that could be written in many ways by one object that cannot. That makes it possible to ask whether two descriptions give the same shape.
+ The Chinese Remainder Theorem | If two {g:shapes} do not touch, then a function on both together is the same as {a:one function on each}, chosen freely. | For whole numbers it says that remainders on dividing by 3 and by 5 can be chosen independently. Computers use this to split up large calculations.

@ 11
This is the bridge of the whole subject. After it, any question about shapes can be handed to algebra, and the answer can be trusted.
+ Zariski’s Lemma | If a number system is built from the complex numbers with {a:finitely many} new ingredients, and you can always divide in it, then {a:nothing new was added}. | This helper result is the engine inside most proofs of the Nullstellensatz.
+ Study’s Lemma | If every point of a {g:curve in one piece} lies on a second curve, then the first equation {a:divides} the second. | So a curve in one piece knows its own equation, up to a constant factor.

@ 12
Take things apart before you study them. This is to shapes what prime numbers are to whole numbers.
+ The Lasker–Noether Theorem | Every ideal is an overlap of {a:finitely many primary ideals}, which play the part of prime powers. | It is the full version of the splitting, and it keeps track of multiplicity as well.

@ 13
Dimension tells you how much freedom is left. If a robot arm has fewer free joints than demands, there is no hope of meeting them all.
+ Noether’s Normalization Lemma | Every {g:variety} of dimension $n$ can be laid over flat $n$-dimensional space so that {a:finitely many} points, and at least one, sit above each spot. | It lets you study a complicated shape as a stack of sheets over a simple one.
+ The fibre dimension theorem | When one variety is mapped {g:onto} another, the part sitting over a typical point has as its dimension {a:the difference of the two dimensions}. | This is the "count the freedom" rule, made exact.

@ 14
Robots jam at singular points and light gathers at them. Knowing where they are often matters more than knowing the rest.
+ Nakayama’s Lemma | To check that some functions {a:generate all the others near a point}, it is enough to check it {g:at that one point}. | It may be the most used lemma in the subject. It turns a question about a neighbourhood into simple arithmetic at a point.
+ Bertini’s Theorem | A {g:typical flat slice} of a smooth projective variety is {g:smooth} again. | So you can study a large shape through its slices without creating new sharp points.

@ 15
It lets us replace a bad shape by a good one at any time. Hundreds of later theorems begin with "by Hironaka, we may assume that it is smooth".
+ Zariski’s Main Theorem | Suppose one projective shape maps onto a second that has only mild (normal) singularities, one to one almost everywhere. Then what sits over each single point is {g:connected}. | Whatever is hidden in a point comes out in one piece.
+ The Weak Factorization Theorem (2002) | If two {g:smooth projective shapes} agree almost everywhere, you can get from one to the other by {a:finitely many} blow-ups and their reverses. | So blowing up is not one trick among many. It is the only one needed.

@ 16
If a curve has a dial, a computer can draw it quickly. That is why fonts and car bodies are made of rational curves.
+ Lüroth’s Theorem | If a curve can be {g:covered} by a dial, even one that passes its points several times, then it also has a {a:perfect dial} that passes almost every point once. | You never have to put up with a wasteful description.

@ 17
A single whole number, the count of holes, decides how a curve behaves in nearly every question that follows.
+ The Riemann–Hurwitz Formula | If a curve with $g$ holes covers one with $h$ holes $n$ times, then {a:$2g - 2 = n(2h - 2) + b$}, where $b$ counts, with weights, the points at which sheets come together. | It shows at a glance which curves can cover which. A curve can never cover one with more holes than itself.

@ 18
This addition protects much of the traffic on the internet, and it was a key step in the proof of Fermat’s Last Theorem.
+ Mazur’s Theorem (1977) | On an elliptic curve over the fractions, the points that {a:return to zero} when added to themselves form one of just {a:15} possible patterns. | The part of the starter kit that goes round in circles is completely known.

@ 19
It is the everyday tool of the subject. When a geometer needs a function with a certain behaviour, this formula says whether there is one.
+ Hurwitz’s Symmetry Bound (1893) | A curve with $g ≥ 2$ holes has {a:at most $84(g - 1)$} symmetries. | Spheres and doughnuts have endlessly many. With two holes or more, symmetry becomes precious.

@ 20
It was one of the first signs that curved shapes hide exact, countable structure. People have been counting curves on shapes ever since, and so do physicists.
+ Six points make a cubic surface | Every smooth cubic surface is a {g:plane} in which {a:six points} have been blown up. | It explains the 27 lines: 6 from the points, 15 from the lines through pairs, and 6 from conics through five of them. And 6 + 15 + 6 = 27.

@ 21
Counting on clocks is the basis of codes and secure messages. It also gave the first hint that dots can have holes.
+ The Chevalley–Warning Theorem (1935) | On a clock with a prime number of hours, take a polynomial with {a:more unknowns than its degree}. The number of its solutions is a {a:multiple of that prime}. | So if you can see one solution, there must be another.

@ 22
It joins two things that seem unrelated: the number of holes you can see, and the fractions you can find.
+ Siegel’s Theorem (1929) | A smooth curve given by an equation in the plane, with {g:at least one hole}, has only {a:finitely many} points whose coordinates are both whole numbers. | With just one hole there may be endlessly many fraction points, but whole numbers already run out.

@ 23
It puts numbers and shapes in one language. The great proofs in number theory of the last sixty years are written in it.
+ Yoneda’s Lemma | A shape is completely known once you know {a:all the maps into it} from every other shape. | Know someone by how they relate to everyone else. This way of thinking is behind most of modern geometry.

@ 24
Most real knowledge is local: weather stations, map sheets, sensor readings. Sheaves are the exact rules for when local pieces make a whole.
+ Checking point by point | If a translation between two sheaves is a {a:perfect match} close to {g:every single point}, it is a perfect match {g:everywhere}. | It is the main convenience of sheaves: large questions can be answered in small places.

@ 25
It measures exactly what goes wrong when pieces will not fit. An obstacle with a size can be worked with.
+ Serre Duality (1955) | On a smooth closed shape of dimension $n$, the obstacles of level $k$ are {a:mirrored} by those of level $n - k$ for a partner sheaf. | It explains the mysterious correction in Riemann–Roch: it is itself a count of functions.
+ Kodaira’s Vanishing Theorem (1953) | If a sheaf is bent {g:positively enough}, all its {a:higher obstacles are zero}. | When the obstacles vanish, estimates turn into exact counts.

@ 26
It says that wavy, transcendental tools and exact algebra agree on closed shapes. So each side may borrow from the other.
+ Chow’s Lemma | Every {g:closed variety}, even one that does not fit in projective space, has a {g:projective} one lying over it that agrees with it almost everywhere. | It often reduces a proof to the projective case.
+ Kodaira’s Embedding Theorem (1954) | A closed complex manifold fits into {g:projective space} exactly when it carries a {a:positively curved line bundle}. | It tells which curved shapes can be written with polynomials at all.

@ 27
Symmetry explains why some equations have no formula. The same idea now guides one of the largest projects in mathematics, the Langlands programme.
+ Riemann’s Existence Theorem | Every {g:finite covering} of a complex curve, even one drawn by hand, is given by {a:polynomials}. | You can describe a shape by a drawing and be sure that equations exist.
+ Belyi’s Theorem (1979) | A closed curve can be written with {a:algebraic numbers} exactly when it covers the sphere with sheets coming together over {g:at most three points}. | So a deep fact about numbers can be read from a child’s drawing on a surface.

@ 28
It turns "how many shapes satisfy these conditions?" into arithmetic. The same arithmetic now appears in physics and in statistics.
+ The 3264 conics | For five typical conics in the plane there are exactly {a:3264} conics {g:touching all five}. | Jakob Steiner gave 7776 in 1848. Only later was the right number found, and this lesson shows why care was needed.

@ 29
Instead of studying shapes one at a time, you get a map of them all. Then you can ask which are typical, which are rare, and how one turns into another.
+ Torelli’s Theorem (1913) | A smooth closed {g:curve} can be recovered from its {a:Jacobian}, the many-dimensional doughnut that records how to add its points, taken together with its natural marking. | Nothing about the curve is lost in the translation.

@ 30
A question from physics solved a problem that geometers had been stuck on for a century. Both subjects changed as a result.
+ Gromov’s Compactness Theorem (1985) | A sequence of curves of {a:limited size} in a closed shape always settles down to a limit, possibly a {g:tree of bubbles}. | Without it the counts would not be reliable, since curves could slip away.

@ 31
Hard curves become stick figures that you can count by hand. The same max-and-plus arithmetic is used to plan timetables.
+ Kapranov’s Theorem | The {g:stick figure} drawn with max-and-plus arithmetic is {a:exactly} the shadow of the curve it came from. | So nothing appears in the skeleton that was not there in the curve.

@ 32
It is the best tool we have to decide which holes come from polynomials. It also shows which shapes can never be written with polynomials.
+ The Lefschetz Hyperplane Theorem (1924) | A smooth {g:flat slice} of a smooth projective shape has the {a:same holes} as the whole, in every size below the slice’s own dimension. | Large shapes can be understood through smaller ones.
+ The Hard Lefschetz Theorem | In a smooth projective shape of dimension $n$, slicing $k$ times matches the holes of size $n + k$ {a:perfectly} with those of size $n - k$. | It gives the diamond a second symmetry, and it also proves facts about counting that have no geometry in them.

@ 33
It brings order to an endless supply of shapes, as the periodic table does for matter.
+ Castelnuovo’s Contraction Theorem | On a smooth projective surface, a {g:sphere that meets itself −1 times} can always be {g:shrunk to a smooth point}. | It undoes a blow-up, and it is the basic step in tidying up a surface.
+ The Enriques–Kodaira Classification | Every closed complex surface can be tidied into one of {a:ten} types. | It is the finished map in dimension 2. In dimension 3 it took until the 1980s, and above that the work continues.

@ 34
It says that two different shapes can hold the same information. A hard count on one side becomes an easy integral on the other.
+ Yau’s Theorem (1978) | Every closed Kähler shape that passes one {a:simple topological test} can be given a geometry with {g:no Ricci curvature}. | These are the Calabi–Yau shapes. String theory uses them for its hidden dimensions.

@ 35
It connects two parts of mathematics that seemed to have nothing in common, and Fermat’s Last Theorem came out as a side effect.
+ The Sato–Tate Theorem (completed 2011) | For a typical elliptic curve, the errors in the dot counts from lesson 21 spread out along {a:one fixed curve}, half of an ellipse. | The errors look random, but their randomness has an exact shape.

@ 36
Open problems show you what the tools are for. They also show how quickly a subject described as timeless can move.
