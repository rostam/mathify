@ 1
A map of the underground ignores distances and keeps connections. Asking what may be ignored, and what may not, is a powerful way to think about anything.
+ Connected stays connected | If a shape is {g:in one piece}, then so is every shape you get from it by a {g:continuous map}. | It is the simplest invariant of all. It also explains why a temperature that goes from 5 to 15 degrees must pass through 10.

@ 2
This was the first theorem of network science. Delivery routes, circuit boards and the reading of DNA all use its descendants.
+ The Handshake Lemma | In every network, the number of places with an {a:odd number of paths} is {a:even}. | Each path has two ends, so counting ends always gives an even total. It is why a network can have 2 or 4 odd places but never 3.

@ 3
It was the first number shown to belong to the shape and not to the way it is drawn. Everything later in the course grows from it.
+ Kuratowski’s Theorem (1930) | A network can be drawn {g:flat without crossings} unless it contains one of {a:two forbidden patterns}: five places all joined to each other, or three houses each joined to three wells. | Designers of circuit boards face this question every day.
+ The Gauss–Bonnet Theorem | Add up the {g:curvature} over a whole closed surface. The total is always {a:360 degrees times the Euler number}. | Dent a ball as much as you like. The new curvature always cancels out.

@ 4
A flat instruction sheet can describe a shape that no one can build in ordinary space. Computer games use the same trick when you leave the screen on one side and return on the other.
+ Radó’s Theorem (1925) | Every surface can be {g:cut into triangles}. | It is what allows us to treat any closed surface as a polygon with glued edges. In dimension 4 the same statement fails.

@ 5
It is a complete catalogue: every closed surface is on it, and none is on it twice. Few subjects ever reach that point.
+ The Uniformization Theorem (1907) | Every closed surface can be given a perfectly even geometry: {g:round, flat or saddle-shaped}. | Its Euler number tells you which: positive, zero or negative. This is the model for lesson 29.

@ 6
It tells you what you may throw away. A complicated shape often shrinks to a simple one with the same holes, and then you can calculate.

@ 7
It is the first case where a whole number controls something continuous. Because it cannot drift, it can be trusted even when measurements are rough.
+ Rouché’s Theorem | Two walkers go round a pole. If the distance between them is always {g:less than} the first walker’s distance from the pole, both have the {a:same winding number}. | It is the dog on a leash. Engineers use a relative of it to test whether a control system is stable.

@ 8
It turns "can I pull this loop off?" into a calculation. For the first time a shape has an algebra of its own.
+ The product rule | A loop in a {g:product} of two shapes is just {a:a pair of loops}, one in each. | A doughnut is a circle times a circle, so its group is a pair of whole numbers.

@ 9
Unwinding a shape makes loops visible as distances. The same idea explains how the equations of lesson 27 in the geometry course hide their symmetry.
+ The Unique Lifting Lemma | A path below can be {g:lifted} to the covering in {a:exactly one way}, once you choose where it starts. | It is the engine of this whole lesson. It turns a loop into a journey with a definite end.

@ 10
It lets you calculate the group of a large shape from its parts. That is how most fundamental groups are found.
+ The Nielsen–Schreier Theorem | Every subgroup of a {a:free group} is {a:free} as well. | It is a statement of pure algebra. The shortest proof is topology: a covering of a network is a network.

@ 11
Living cells have to unknot their DNA before they can divide. Knots are also the testing ground for much of modern topology.
+ Dehn’s Lemma (Papakyriakopoulos, 1957) | A knot can be {g:undone} exactly when the group of the space around it is {a:the whole numbers}. | Max Dehn published a proof in 1910 with a gap in it. It took almost fifty years to close.
+ Alexander’s Theorem (1923) | Every knot can be drawn as a {g:closed braid}. | A braid is a much tidier object, and braids can be multiplied.

@ 12
It proves that something exists without having to find it. Economists use it to show that markets and games have a balance point.
+ The No-Retraction Lemma | You cannot pull a {g:disc} onto its rim while {a:every point of the rim stays where it is}, unless you tear it. | It is the heart of the proof. A drum skin cannot be drawn back onto its frame without a rip.
+ The Perron–Frobenius Theorem | A square table of {a:positive numbers} always has a {a:positive balance}: a list of positive scores that the table only rescales. | Early web search ranked pages with such a balance. One proof uses Brouwer.

@ 13
Loops are hard to compare, but holes can be counted. That is what makes homology a tool for machines as well as people.

@ 14
One short fact makes the whole theory possible. It also stands behind the laws of electricity and magnetism.
+ Stokes’s Theorem | Add up a change over a {g:region} and you get the total along its {g:rim}. | The fundamental theorem of calculus is the simplest case. "A rim has no rim" is its shadow.

@ 15
It replaces guessing by arithmetic. A computer can now find the holes of a shape that nobody could picture.
+ Homotopy invariance | Shapes that can be {g:squashed into each other} have {a:the same homology}. | So the answer does not depend on how you cut the shape into triangles.

@ 16
It is the bridge between the two halves of the course. Loops hold more information, and holes are easier to count. Hurewicz says exactly how they are related.

@ 17
Cut, calculate, glue. This is how homology is worked out in practice, by people and by programs.
+ The Excision Theorem | To compare a shape with a part of it, you may {g:cut away} anything {a:well inside that part}. The comparison does not change. | This is what homotopy groups lack, and it is the reason homology can be computed.
+ The Snake Lemma | When three chains of algebra fit together level by level, their holes join into {a:one long sequence}, with a hidden step from each size to the next. | It builds every long exact sequence in this course. Its proof was even shown in a Hollywood film, in 1980.
+ Invariance of dimension (Brouwer, 1911) | Flat spaces of {g:different dimensions} are never the same shape. | It sounds obvious. Yet there are curves that fill a whole square, so it did need a proof.

@ 18
It is a lesson in honesty: the obvious can be hard to prove. The tool that settles it also works in every dimension.
+ The Schoenflies Theorem | The inside of a closed curve in the plane is always {g:a disc}, however wild the curve. | One dimension up, this is false. The {g:horned sphere}, found by James Alexander in 1924, is a sphere with a tangled outside.
+ Invariance of domain | If a piece of flat space is placed inside a space of {a:the same dimension} without overlapping itself, then {g:open regions stay open}. | It rules out many strange pictures at one stroke.

@ 19
It explains why some designs are impossible, from hair without a crown to a fusion chamber shaped like a ball. That is one reason why they are built as doughnuts.
+ The Lefschetz Fixed Point Theorem (1926) | A map from a closed shape to itself gives a whole number, computed from {a:what it does to the holes}. If the number is not zero, {g:some point stays where it is}. | It contains Brouwer’s theorem as the simplest case. Its cousin for clocks counts the dots of the geometry course.

@ 20
It is a favourite of computer scientists. Questions about fair division and about networks turn out to be questions about spheres.
+ The Lusternik–Schnirelmann Theorem (1930) | Cover an $n$-dimensional sphere with {a:$n + 1$} closed pieces. At least one of them contains {g:two opposite points}. | In 1978 László Lovász used this circle of ideas to solve a puzzle about networks that had nothing to do with spheres.

@ 21
Cohomology can be multiplied, so it sees more than a count of holes. It is also the language in which physicists write electric and magnetic fields.
+ De Rham’s Theorem (1931) | The holes you find with {a:calculus} are the same as the holes you find with {g:triangles}. | Fields that look like a slope everywhere, but are not one, exist only because of holes.
+ The Künneth Formula | The holes of a {g:product} are found by {a:multiplying} the holes of its parts. | A circle has one hole of size 0 and one of size 1. So a doughnut has 1, 2, 1.
+ The Universal Coefficient Theorem | The homology of a shape in whole numbers determines its {a:cohomology}, and its homology with {a:any other kind of number}. | You calculate once, and then you can translate.

@ 22
It cuts the work in half, and it shows that space without edges has a hidden symmetry.
+ Odd dimensions balance out | Every closed manifold of {g:odd dimension} has Euler number {a:zero}. | By duality its holes cancel in pairs. So you can always comb a 3-dimensional sphere.

@ 23
It says when algebra is enough. If the homotopy groups cannot tell a map from a perfect match, nothing can.
+ The Five Lemma | Two sequences run side by side with five steps each. If the {a:four outer steps match}, then the {a:middle one matches} as well. | A small piece of bookkeeping that is used in a great many proofs in this subject.
+ The Cellular Approximation Theorem | Every map between shapes made of cells can be {g:nudged} so that each cell lands on {a:cells of its own size or smaller}. | So a loop never needs more than the edges.

@ 24
It opens a new world. Homology says a sphere has a single hole, while homotopy finds more and more ways to wrap around it.
+ Coverings change nothing higher up | A shape and its {g:covering} have the {a:same homotopy groups} from size 2 on. | So a doughnut has none, because it unrolls to a flat plane.

@ 25
It showed that spheres can wrap around smaller spheres. Today it describes the state of a quantum bit, the building block of a quantum computer.

@ 26
Every phone, game and spacecraft that keeps track of its orientation has to deal with this double life of rotations.

@ 27
It is the main way to get information about a complicated shape out of simpler ones. Most of what we know about spheres starts here.
+ The Homotopy Lifting Lemma | If a map can be {g:lifted} into a bundle, then a {g:slow change} of that map can be {a:lifted too}. | This one property is all that is needed to get the long exact sequence.

@ 28
The simplest shapes have the most mysterious groups. Trying to understand them has produced much of modern topology.
+ The Blakers–Massey Theorem | Cutting and gluing works for homotopy groups too, but only in a {a:limited range} of sizes. | Freudenthal’s theorem is a special case. Beyond the range the chaos begins.

@ 29
It answers a question about the possible shapes of a universe. It also shows that calculus can solve a problem of pure shape.
+ The h-Cobordism Theorem (Smale, 1962) | In dimension 5 and above, two simply connected shapes that are the {a:two ends of a region with no extra holes} are {g:the same}. | It is the reason that high dimensions are easier. There is room to move things out of the way.
+ Geometrization (Thurston’s conjecture, proved by Perelman) | Every closed 3-dimensional shape can be cut into pieces that each carry one of {a:eight geometries}. | It does for dimension 3 what lesson 5 did for surfaces. The Poincaré conjecture is one consequence.

@ 30
It shows that homology and homotopy are two views of one thing. Modern topology is built on that unity.
+ Postnikov’s layers | Every connected shape can be built up in layers, where each layer has {a:only one homotopy group}. | It is a second way to take shapes apart. Cells build with simple homology, and these layers build with simple homotopy.

@ 31
It counts twisted families in place of holes. Physicists use it to classify new materials that conduct only on their surface.
+ The Atiyah–Singer Index Theorem (1963) | For a large class of equations on a closed shape, the number of {a:solutions minus obstacles} depends only on the {g:shape}. | It joins calculus and topology, and it is used in quantum physics. Riemann–Roch from the geometry course is a special case.

@ 32
It looks frightening, but it is only careful bookkeeping. It makes calculations possible that were out of reach before.
+ Euler numbers multiply | When one shape is a {g:bundle} over another, its Euler number is that of the base {a:times} that of the fibre. | It is the first thing to check when somebody claims that a bundle exists.

@ 33
It carries topology into laboratories. Doctors, brain researchers and engineers now use homology.
+ The Structure Theorem for Barcodes | The complete history of births and deaths of holes is described by {a:one set of bars}, and there is only one way to do it. | Without it, the picture under the figure would be a choice, not a fact.

@ 34
It showed that calculus is not decided by shape alone. Nobody had thought to ask before Milnor found the example.
+ Whitney’s Embedding Theorem (1944) | Every smooth $n$-dimensional shape fits, without crossing itself, into flat space of dimension {a:$2n$}. | So the Klein bottle fits into 4 dimensions, and every exotic sphere of dimension 7 into 14.

@ 35
Open problems show you what the tools are for. They also show how quickly the map is being redrawn.
