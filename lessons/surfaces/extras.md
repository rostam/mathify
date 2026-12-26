@ 1
Whoever plans pipes, tracks or circuits meets this question sooner or later. It also leads straight into the study of surfaces.

@ 2
The difference between a network and its drawing is the most important one in the whole course. Many wrong proofs fail exactly here.
+ Jordan’s Curve Theorem | Every {g:closed line without crossings} divides the paper into {a:exactly two} parts, {g:inside and outside}. | Everything about regions rests on it. It sounds obvious, but the proof is hard.
+ Whitney’s Uniqueness Theorem (1932) | If a {g:planar network} stays in one piece whenever {a:any two dots} are removed, it has {g:only one drawing} on the ball, up to mirror images. | For such networks the drawing is in the network after all.
+ The Hopcroft–Tarjan Test (1974) | Whether a {g:network} is planar can be decided in a time that {a:grows only in step} with the number of dots. | It makes the question practical for networks with millions of dots.

@ 3
With this one count a question about infinitely many drawings becomes a small calculation.
+ Networks in several pieces | For a drawing in {a:$k$} pieces, {a:dots − lines + regions = $1 + k$}. | One must not forget the condition that the drawing hangs together.
+ The five regular solids | {a:Exactly five} {g:solids} have equal regular faces and equally many of them at each corner. | It follows from Euler’s formula by a short calculation.

@ 4
From here on, “it does not work” is no longer a feeling but a proof. The small number of lines is also the reason why many programs run so fast on planar networks.
+ The Lemma of Small Degree | In every {g:planar network} with at most one line between two dots, there is a dot with {a:at most 5} neighbours. | It starts nearly every proof about colouring maps.
+ Four small dots | Each {g:planar network} with at least 4 dots has {a:at least four} dots with {a:5 or fewer} neighbours. | A little more than one dot is often what a proof needs.

@ 5
A theorem of this kind is what mathematicians dream of: a property about infinitely many drawings can be read off from two small patterns.
+ Mac Lane’s Theorem (1937) | A {g:network} is planar exactly if its {g:round trips} can be built from a stock in which {a:no line occurs more than twice}. | It recognizes planarity by algebra alone. The course on algebraic topology shows the background.
+ The Hanani–Tutte Theorem | If a {g:network} can be drawn so that any two lines without a common dot cross {a:an even number of times}, it is {g:planar}. | One only has to look at even and odd, which leads to simple equations.

@ 6
Straight lines are easy to read and easy to store. Programs that draw networks rely on this theorem.
+ Tutte’s Spring Theorem (1963) | If a {g:planar network} is held together firmly enough, {g:rubber bands} with a nailed outer region come to rest {a:without crossings}. | It gives a drawing by solving simple equations.
+ Schnyder’s Theorem (1990) | Every {g:planar network} with {a:$n$} dots can be drawn with straight lines on a grid of {a:$n - 2$ times $n - 2$}. | So the drawing never needs very fine distances.
+ The Circle Packing Theorem (Koebe, 1936) | Every {g:planar network} is the contact pattern of {g:discs} that {a:do not overlap}. | It connects networks with the geometry of curved surfaces.

@ 7
Two theorems for the price of one. This exchange is used in all of modern mathematics, far beyond maps.
+ Whitney’s Duality Theorem (1932) | A {g:network} has a {g:twin} exactly if it is {a:planar}. | Planarity can be recognized without any drawing.
+ Round trips and cuts | A {g:round trip} in a network is a {g:smallest cut} in its twin. | Shortest routes and narrowest places become one and the same problem.

@ 8
Kempe’s chains are the first tool with which colourings can be repaired. They still occur in every proof of the four colour theorem.
+ The Six Colour Theorem | Every {g:planar network} can be coloured with {a:six} colours. | It takes three lines to prove and shows the method in its purest form.
+ Thomassen’s List Theorem (1994) | If every dot of a {g:planar network} has its {g:own list} of {a:five} permitted colours, a correct colouring is always possible. | The proof is even shorter than Heawood’s. With lists of four colours the statement is false.

@ 9
It was the first famous theorem proved with a computer. It changed what people understand by a proof.
+ Tait’s Theorem (1880) | The {g:countries} of a map with three borders at each corner can be coloured with {a:four} colours exactly if its {g:borders} can be coloured with {a:three}. | It turns the question about countries into one about lines.
+ Grötzsch’s Theorem (1959) | Every {g:planar network without triangles} can be coloured with {a:three} colours. | Triangles are the only thing that makes maps difficult.
+ The new proof of 2026 | Every {g:large map} contains {a:very many} separate places that can be shrunk at once. | It makes colouring as fast as reading the map. The authors are Inoue, Kawarabayashi, Miyashita, Mohar, Thomassen and Thorup.

@ 10
Moving charges is today one of the most used methods in the theory of networks. It also explains why footballs have twelve pentagons.
+ Wernicke’s Theorem (1904) | If every dot in a {g:planar network of triangles} has at least {a:5} neighbours, then a dot with {a:5} neighbours lies next to one with {a:5 or 6}. | It was the first unavoidable list worth the name.
+ Kotzig’s Theorem (1955) | In every {g:planar network} that stays in one piece whenever two dots are removed, there is a line whose ends have {a:at most 13} neighbours together. | It is a pretty limit that cannot be improved.

@ 11
This is the first surface on which something really new happens. And here a colour problem was solved completely 86 years before the one for paper.
+ The Line Limit on the Torus | A network with {a:$n$} dots on the {g:torus} has {a:at most $3n$ lines}. | So $K_8$ does not fit, since it has 28 lines instead of the permitted 24.
+ Seven colours on the torus (Heawood, 1890) | Every {g:map on the torus} can be coloured with {a:seven} colours, and some need all seven. | It was the first complete answer for any surface.

@ 12
A complete list means that one can prove something about all surfaces by going through the cases.
+ Dyck’s Theorem (1888) | A {g:handle and a crosscap} together are the same as {a:three crosscaps}. | So mixed surfaces are not needed in the list.
+ Radó’s Theorem (1925) | Every {g:surface} can be divided into {a:triangles}. | Only this makes it possible to count dots, lines and regions on any surface.

@ 13
One number tells you which surface you are on. The same number occurs in geometry as total curvature.
+ The Line Limit on Surfaces | On a {g:surface with Euler number $χ$} a network with {a:$n$} dots has {a:at most $3n - 3χ$ lines}. | All lower limits for the number of handles come from it.
+ Youngs’s Theorem (1963) | If a {g:connected network} is drawn on a surface with {a:as few handles as possible}, {g:every region is a disc}. | So Euler’s count may be used without further thought.

@ 14
On this surface you can see most clearly that left and right are not a matter of course.
+ Networks on the Möbius strip | A {g:network} can be drawn on the {g:Möbius strip} exactly if it can be drawn on the {g:projective plane}. | A strip of paper is therefore enough to play with it.
+ The projective plane and the ball | Every network on the {g:projective plane} has a {g:planar network} lying over it in {a:two layers}. | This is the easy half of Negami’s conjecture in the last lesson.

@ 15
Thanks to this theorem computers can work with surfaces without ever seeing one.
+ The Rotation Theorem with twisted lines | If one also notes for each line whether it is {a:twisted}, one obtains the drawings on {g:surfaces with crosscaps} too. | So a single method covers all surfaces.
+ Duke’s Theorem (1966) | If a network can be drawn with regions that are discs on surfaces with {a:$g$} and with {a:$h$} handles, then also with {a:every number in between}. | The possible numbers of handles have no gaps.
+ Thomassen’s Hardness Theorem (1989) | Finding the {a:smallest number of handles} for a network is {g:one of the hard problems} (NP-hard). | It explains why there is no simple formula for all networks.

@ 16
The genus measures how far a network is from being planar. It is the basic quantity of the whole field.
+ Ringel’s Formula (1965) | For {a:$m$} houses and {a:$n$} wells, {a:$(m - 2)(n - 2)/4$} handles, rounded up, are needed. | It is the second great family for which the answer is known.
+ The Block Theorem (1962) | If networks are joined at {g:single dots}, their {a:numbers of handles add up}. | It lets you take networks apart before calculating.
+ Xuong’s Theorem (1979) | The {a:largest possible} number of handles can be read off from a {g:tree} inside the network. | Curiously, the largest number is easy to find and the smallest is not.

@ 17
Here a single formula answers a question for infinitely many surfaces at once.
+ Heawood’s Formula with crosscaps | On a surface with {a:$k$} crosscaps, {a:$(7 + √(1 + 24k))/2$} colours, rounded down, are enough. | It has exactly one case that can be improved, the Klein bottle.

@ 18
It is one of the longest rescue operations in mathematics: a gap from 1890 was closed in 1968. The methods now belong to the basic tools.
+ Dirac’s Map Colour Theorem (1952) | A network on a surface with holes needs the {a:full Heawood number} of colours only if {g:that many dots are all joined} in it. | The extreme case has only one cause. The last few surfaces were settled in 1979 by Michael Albertson and Joan Hutchinson.

@ 19
An exception shows what a formula really says. That is why it is worth as much as a rule.
+ Franklin’s Network | There is a network with {a:12} dots and three lines at each, which divides the {g:Klein bottle} into {a:six} countries that all touch. | So six colours are really needed there.
+ Ringel’s Theorem for crosscaps (1959) | Except on the {g:Klein bottle}, the {a:formula with crosscaps} is exactly right on every such surface. | With this the colour question was answered for half of all surfaces.

@ 20
Something enormous is described by something tiny. The same principle is used for crystals and for good communication networks.
+ The Gross–Tucker Theorem (1977) | Every {g:network with a free symmetry} is the {g:unfolding of a small plan}. | So the method does not miss any symmetric network.
+ Hurwitz’s Bound for networks | A {g:surface with $g$ handles}, $g$ at least 2, has at most {a:$84(g - 1)$} symmetries that keep its sides. | Drawings on surfaces cannot be arbitrarily symmetric.

@ 21
Minors fit surfaces perfectly, since shrinking never spoils a drawing. That is why this idea dominates the field today.
+ Wagner’s Kit (1937) | Every network {g:without $K_5$ as a minor} is glued together from {g:planar pieces} and copies of {a:one network with 8 dots}. | It was the model for the great structure theorem.
+ Wagner’s Equivalence | The {a:four colour theorem} and Hadwiger’s guess for {g:networks without $K_5$} are {a:equivalent}. | It shows that surfaces are not the real reason for the four colours.

@ 22
Many mathematicians count it among the deepest theorems about finite things. It promises order in every infinite collection of networks.
+ Kruskal’s Tree Theorem (1960) | In every {g:infinite list of trees}, {a:two} fit into one another. | It is the first case, and it is already so strong that it goes beyond ordinary arithmetic.
+ Dickson’s Lemma (1913) | The {g:game with the cells} ends in {a:every dimension}. | It is the small core of all theorems of this kind.
+ Finite lists for all surfaces | For each {g:surface} there are only {a:finitely many} smallest networks that do not fit on it. | It is Kuratowski’s theorem for all surfaces at once.

@ 23
Here the difference between “there is” and “here it is” becomes tangible. It is a warning and an invitation.
+ Mohar’s Algorithm (1999) | For {g:each fixed surface}, one can decide in a time that {a:grows only in step} with the network whether it fits. | One does not need to know the list of culprits.
+ Torus networks without houses and wells | If a network does not contain {g:$K_{3,3}$} as a minor, there are only {a:4} culprits for the torus. | It was proved by Andrei Gagarin, Wendy Myrvold and John Chambers.

@ 24
Tree-width tells you whether a hard problem is easy on a given network. It is used in artificial intelligence and in the design of computer programs.
+ Courcelle’s Theorem (1990) | If the {a:tree-width} is limited, every question that can be written in a certain {g:simple language} can be answered {a:quickly}. | One theorem replaces hundreds of separate programs.
+ The Grid Theorem | A network with {a:large tree-width} always contains a {g:large grid} as a minor. | So a network is either almost a tree or contains a grid.
+ Seymour and Thomas’s Search Theorem (1993) | The {a:tree-width plus one} is the number of {g:searchers} needed to catch a visible fugitive in the network. | It turns a dry number into a game.

@ 25
Divide and conquer is one of the most successful ideas in computing. Planar networks are made for it.
+ Separators on surfaces (1984) | On a surface with {a:$g$} handles about {a:$√(gn)$} dots are enough to cut the network. | Few holes do little harm.
+ Nested cutting (Lipton, Rose and Tarjan, 1979) | Systems of equations on a {g:planar network} with {a:$n$} unknowns can be solved in about {a:$n√n$} steps. | It is used when bridges, aircraft and buildings are calculated.

@ 26
Here networks meet knots. And it becomes clear that order can be unavoidable even in space.
+ The Petersen Family Theorem (1995) | A {g:network} can be placed in space {g:without links} exactly if none of {a:7} networks is a minor of it. | It is the counterpart of Kuratowski’s theorem in space.
+ Knots in large networks (Negami, 1991) | For {g:every knot} there is a number {a:$n$} such that {a:$n$} dots joined by straight sticks always contain it. | However you place the sticks, large networks contain all knots.

@ 27
The lemma is short, its proof is a gem, and it solves problems in geometry that seem to have nothing to do with networks.
+ The Szemerédi–Trotter Theorem (1983) | {a:$n$} points and {a:$n$} straight lines meet in {a:at most about $n^{4/3}$} pairs. | Székely’s proof with the crossing lemma fits on half a page.
+ Hardness of crossings (Garey and Johnson, 1983) | Finding the {a:smallest number of crossings} is {g:one of the hard problems} (NP-hard). | That is why programs for drawing networks have to be content with good approximations.

@ 28
Circuit boards and computers with stacks need exactly this kind of order. And the exact answer for planar networks took over thirty years.
+ Bernhart and Kainen’s Theorem (1979) | A {g:network} fits on {a:two pages} exactly if lines can be added to make it a planar network with {g:a round trip through all dots}. | It connects books with an old question about round trips.
+ The Product Structure Theorem (2019) | Every {g:planar network} lies in a {g:product} of a {g:path} and a network of {a:small tree-width}. | With it the queues were tamed, and many other old questions too.

@ 29
The question sounds like science fiction, but it arises for every circuit board with two layers.
+ The thickness of complete networks | If {a:$n$} dots are all joined, {a:$(n + 7)/6$} layers, rounded down, are needed, except for {a:9 and 10} dots, which need {a:3}. | So eight dots fit into two layers and nine do not.
+ The Twelve Colour Theorem for two layers | Every {g:network made of two planar layers} can be coloured with {a:12} colours. | For the upper limit nobody has anything better, even after more than sixty years.

@ 30
Hadwiger’s question asks for the true reason why colours are needed. It has guided the field for eighty years.
+ The case of six colours (1993) | Networks {g:without $K_6$ as a minor} can be coloured with {a:five} colours. | Robertson, Seymour and Thomas derived this from the four colour theorem.
+ Thomassen’s Finiteness Theorem (1997) | On {g:each surface} there are only {a:finitely many} smallest networks that need {a:more than five} colours. | So five colours nearly always suffice, on every surface.

@ 31
This is a question from the heart of the field, and a proof of 2026 that you can read yourself with some practice.
+ Jaeger’s Eight-Flow Theorem (1979) | The lines of every {g:network without a bridge} can be labelled with {a:seven symbols} so that {a:everything cancels at each dot}. | The new proof builds on it.
+ Seymour’s Six-Flow Theorem (1981) | In every {g:network without a bridge} a {g:current} can flow with the whole strengths {a:1 to 5}. | Tutte suspected that 1 to 4 are enough. That is still open as far as we know.
+ Round trips and surfaces | If {a:three} lines meet at each dot, {g:round trips} that use every line {a:twice} are the same as a drawing on a {g:surface}. | So the new theorem gives a drawing for all such networks.

@ 32
Open questions show that the subject is alive. Some of them can be explained to a child.
+ The Two-Fold Cover Theorem (Negami) | A connected network has a {g:planar network} over it in {a:two layers} exactly if it belongs on the {g:projective plane} or on the {g:ball}. | With two layers the conjecture is right.
