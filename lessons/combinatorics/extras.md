@ 1
Pairing is the most convincing kind of proof. In a computer it also turns one kind of data into another without losing anything.
+ The Double Counting Principle | If you count the {g:same collection} in {a:two ways}, both {a:results are equal}. | It turns every clever way of sorting things into an equation.

@ 2
Generating functions turn counting into calculating. They are used in probability, in computer science and in physics, wherever infinitely many cases must be kept in order.
+ Rational generating functions | A {a:sequence of numbers} follows a {g:fixed rule from its last few members} exactly if its generating function is a {a:quotient of two polynomials}. | It tells you for which questions a quick step-by-step rule exists.

@ 3
The trick with the mirror is also used for share prices and for the queue at a counter: how likely is it that a line never falls below a limit?
+ Bertrand’s Ballot Theorem (1887) | If Anna gets {a:$a$} votes and Ben {a:$b$}, fewer than Anna, then the chance that {g:Anna is always ahead} during the count is {a:$(a - b)/(a + b)$}. | It is the same question as for mountain ranges, with a different end point.

@ 4
Partitions describe how energy is spread over the notes of a string and how large molecules build up. And their diagrams carry the rest of this course.
+ The Rogers–Ramanujan Identities | There are as many {g:partitions whose pieces differ by at least 2} as {g:partitions into pieces that leave the remainder 1 or 4 when divided by 5}. {a:Both counts always agree.} | It is far deeper than Euler’s theorem, and it appears in the physics of a gas on a grid.

@ 5
The idea of letting plus and minus cancel is one of the strongest in mathematics. In topology whole theories are built on it.
+ Hardy and Ramanujan (1918) | The {g:number of partitions of $n$} grows about like {a:$e$ to the power $π√(2n/3)$}, divided by {a:$4n√3$}. | It gives an astonishingly good estimate without counting.
+ Ramanujan’s Congruences (1919) | The {g:number of partitions} of 4, 9, 14, 19 … can always be {a:divided by 5}. | It shows that partitions have secrets that cannot be seen in single cases.

@ 6
A letter that remembers more than the number is a recurring trick. In quantum physics $q$ even has a physical meaning.
+ Counting subspaces | If {a:$q$} is a power of a prime, then the {a:Gaussian binomial} counts the {g:lines, planes and so on} in a geometry with {a:$q$} numbers. | It makes a set into the shadow of a geometry, as if there were “a field with one element”.

@ 7
Sorting is one of the most frequent tasks of a computer. The number of inversions says how much disorder there is.
+ MacMahon’s Theorem on the Major Index (1913) | There are as many {g:permutations} with {a:$k$ inversions} as permutations in which the {a:places followed by a smaller number add up to $k$}. | Two quite different measures of disorder are distributed in the same way.

@ 8
Whoever wants to list substances, circuits or patterns must know which are the same. This lemma does it without comparing them all.
+ Pólya’s Enumeration Theorem (1937) | The number of {g:different patterns} can be found {a:sorted by how often each colour occurs}, from a formula for the {g:cycles of the symmetries}. | With it chemists counted molecules before anyone could make them.

@ 9
It connects two questions that seemed to have nothing in common. Such finds often point to a deeper theory.
+ Stembridge’s q = −1 Phenomenon | For many collections with a formula in {a:$q$}, the value at {a:−1} counts the things that a {g:mirror} leaves unchanged. | From this example the general law with all turns was found.

@ 10
The symmetries of atoms, crystals and particles are studied in this way. The possible worlds determine what can be observed.
+ Maschke’s Theorem (1899) | Every {g:space on which a finite group acts} splits completely into {a:building blocks that cannot be split further}. | Only because of this is it enough to know the building blocks.

@ 11
Standard tableaux are to this field what prime numbers are to arithmetic: simple to explain and to be found everywhere.
+ The Branching Rule | If you {g:leave one card alone}, the world of a shape splits into the {a:worlds of all shapes with one corner box fewer}, each once. | It explains why tableaux count dimensions: a tableau is a path that takes away box after box.

@ 12
With this formula one can calculate dimensions for shapes with thousands of boxes. It is also the start of many later formulas of the same kind.
+ The Hook Content Formula (Stanley, 1971) | The number of {g:fillings with the numbers 1 to $n$ and repetitions} is also a {a:product over all boxes, divided by the hook lengths}. | It gives the dimensions for the turns of a space, as they are needed for particles.

@ 13
This card game connects sorting, symmetry and probability. It has been generalised to dozens of other situations.
+ Knuth’s Theorem (1970) | Two {g:orders of cards} give the {g:same tableau of values} exactly if {a:two simple swaps of three neighbours} lead from one to the other. | It makes tableaux into something that one can multiply.

@ 14
Comparing two strands of DNA or two versions of a text comes down to a longest rising chain.
+ Greene’s Theorem (1974) | The {a:first $k$ rows} of the tableau together have as many boxes as the {g:most cards that $k$ rising chains can cover}. | It explains what the whole shape says about a shuffle, not only its first row.

@ 15
Two proofs of the same equation are more than one. Each of them can be generalised in a direction that the other does not show.
+ Counting involutions | The {a:numbers of fillings, without squares}, add up to the number of {g:shuffles that undo themselves}. | It follows from the card game, for these shuffles have two equal tableaux.

@ 16
The game shows that there is a hidden rotation in a rectangle of numbers. With such sliding one can calculate with shapes.
+ The order of slides does not matter | If a {g:tableau has several gaps}, then {a:every order of filling them} leads to the {g:same result}. | This is why the sliding game can be used as a tool in proofs.

@ 17
Everything that does not depend on the numbering is symmetric: averages, the energy of equal particles, the coefficients of an equation.
+ Newton’s Identities | The {a:sums of powers} can be calculated step by step from the {a:building blocks $e_1, e_2, …$}, and the other way round. | A computer uses them to get from the traces of a table to its characteristic polynomial.

@ 18
Schur polynomials describe particles in physics, conditions in geometry and symmetry in algebra. That one thing fits all three is one of the miracles of the field.
+ The Cauchy Identity | The product of all {a:$1/(1 - x_iy_j)$} is the {a:sum over all shapes} of {a:Schur polynomial in $x$ times Schur polynomial in $y$}. | It is the algebraic form of the card game from lesson 13.
+ The Jacobi–Trudi Formula | Every {a:Schur polynomial} is the {a:determinant} of a small table of simple symmetric formulas. | With it a computer can calculate Schur polynomials quickly.

@ 19
The rule is needed whenever two systems with symmetry are put together, such as two particles or two spins.
+ The Pieri Rule | Multiplying a shape by a {g:single row of $k$ boxes} gives {a:all shapes with $k$ more boxes, no two of them in the same column}, each {a:once}. | It is the simple special case with which one can calculate almost everything by hand.

@ 20
Eigenvalues describe vibrations, energies and data. Anyone who adds two effects needs to know what can come out.
+ Weyl’s Inequality (1912) | The {a:largest eigenvalue of a sum} is {a:at most the sum of the largest eigenvalues} of both {g:tables}. | It is the simplest of all the rules on Horn’s list and is used every day in statistics.

@ 21
Counting solutions before looking for them helps when controlling robots and in computer vision. And the question led to a foundation for a whole branch of geometry.
+ The Shapiro Conjecture (Mukhin, Tarasov and Varchenko, 2005) | If the {g:conditions} come in a special way from {g:points on one curve}, then {a:all solutions are real}. | So there are cases in which no solution hides among the complex numbers.

@ 22
Whoever has the character table can take apart every symmetry of this group. Tables of this kind were also needed to find the largest exceptional group.
+ Characters are enough | Two {g:worlds} in which a finite group acts are the {g:same} exactly if they have the {a:same characters}. | A few numbers thus replace a whole space.

@ 23
Taking sums apart is an everyday task, from counting with overlaps to the primes. Rota’s essay showed that it is always the same principle.
+ Inclusion and Exclusion | The size of a {g:union of several collections} is the sum of their sizes {a:minus the overlaps of two, plus the overlaps of three} and so on. | It is Möbius inversion for the order of all teams.
+ Dilworth’s Theorem (1950) | In every finite {g:order}, the largest number of {g:things none of which is below another} equals the {a:smallest number of chains} that cover everything. | It helps when distributing jobs among machines.

@ 24
How many things can there be without one containing another? Such questions appear in databases and when testing software.
+ The Erdős–Ko–Rado Theorem (1961) | If every two {g:teams of $k$ people} out of $n$ are to have a common member, and {a:$n$ is at least $2k$}, then the best choice is {a:all teams with one fixed person}. | It is the counterpart of Sperner’s theorem, and there is a beautiful proof with eigenvalues.

@ 25
Solids in many dimensions describe the choices in planning problems. The number of their corners says how long a search can take.
+ The Upper Bound Theorem (McMullen, 1970) | Among all {g:solids with $n$ corners} in a given dimension, the {a:cyclic polytopes} have the {a:most faces of every kind}. | It says how complicated a solid can get at worst.

@ 26
Greedy methods are fast and simple. Matroids say exactly when one may trust them.
+ The Greedy Theorem (Rado and Edmonds) | {a:Always taking the cheapest permitted thing} gives the best result for all prices exactly if the {g:choices form a matroid}. | It explains why cable networks can be planned so simply.
+ Tutte’s Theorem on Networks | A {g:matroid comes from a network} exactly if it does not contain {a:any of five small culprits}. | It is the counterpart of Kuratowski’s theorem on drawings without crossings.

@ 27
Rows that rise and then fall are easy to handle: one can estimate, sample at random and calculate with them quickly.
+ Newton’s Theorem on Real Zeros | If a {a:polynomial with positive coefficients} has {a:only real zeros}, then its coefficients are {a:log-concave}. | It is the oldest and simplest way to prove such a thing.
+ Counting bases quickly (Anari, Liu, Oveis Gharan and Vinzant, 2018) | The {g:full choices in a matroid} can be {a:counted approximately in a short time}, by walking among them at random. | The same ideas as for the inequalities also led to a fast method.

@ 28
Mirror groups describe crystals, regular solids and the symmetries of particles. A theorem that holds for all of them has usually found the right reason.
+ Counting regions | In a {g:room of mirrors} the number of regions is the {a:product of a few whole numbers}, its degrees. For {g:shuffles} they are {a:2, 3, …, n}. | The same degrees also give the Catalan numbers of the room.

@ 29
Such stacks are a model for the surface of crystals. The arctic circle was the first sign of a law that governs many random surfaces.
+ The Lindström–Gessel–Viennot Lemma | The number of {g:families of paths that do not meet} is a {a:determinant} made of the {a:numbers of single paths}. | It turns a hard counting problem into a routine calculation.

@ 30
The question connected counting with statistical physics. Since then both sides have learned a great deal from each other.
+ The Theorem of Razumov and Stroganov (proved by Cantini and Sportiello, 2010) | The {a:most probable state} of a certain {g:quantum chain} can be read off by {a:counting arrangements of square ice}. | It shows that the numbers 1, 2, 7, 42 have a physical meaning.

@ 31
Cluster algebras are used to calculate the scattering of particles. And they explain why some calculations always come out whole.
+ The Ptolemy Relation | In a {g:quadrilateral with its corners on a circle}, {a:the product of the diagonals} is the {a:sum of the products of opposite sides}. | This theorem from antiquity is the pattern for the rule with which clusters change.
+ Finite Types (Fomin and Zelevinsky, 2003) | The {g:cluster algebras with finitely many letters} correspond to the {a:crystal-like rooms of mirrors}. | The same list appears again in a place where nobody had looked for it.

@ 32
The theorem connects colourings with geometry and probability. It is also a good example of how a simple idea can solve an old question.
+ Stanley’s Theorem on Orientations (1973) | If you put {a:−1} into the {a:chromatic polynomial}, you get, up to the sign, the number of ways to {g:put arrows on all lines without a round trip}. | A number that makes no sense as a count of colours nevertheless counts something.

@ 33
Open questions show where the tools are not yet enough. The question of what a number counts has also become important for the theory of hard computations.
+ Reduced Kronecker coefficients (Murnaghan, 1938) | If the {g:first rows of all three shapes} are made longer and longer by the same amount, then the {a:Kronecker coefficient} {a:stops changing}. | It gives some order at least for large shapes.
