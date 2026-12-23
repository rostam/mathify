@ 1
Roads, friendships, molecules, power lines and the internet are all networks. Whatever is proved about dots and lines holds for all of them at once.
+ The Handshake Lemma | Add up the {a:degrees} of all dots. The result is {a:twice the number of} {g:lines}. | Every line has two ends. So the number of people who have shaken an odd number of hands is always even.

@ 2
It is the step from a picture to a calculation. Every computer that works with a network stores it as a table of this kind.
+ Renaming the dots | Two networks are the same exactly when one {a:table} can be turned into the other by {a:shuffling rows and columns in the same way}. | So the question of lesson 1 is now a question about tables.

@ 3
It gives a meaning to multiplying tables. Route planners, search engines and the study of friendships all count walks.
+ Tables know distances | Two dots are {g:$k$ steps apart} exactly when their entry is {a:zero in all lower powers} of the table and {a:not zero in the $k$-th}. | So a computer can find the diameter of a network by multiplying.

@ 4
Trees are the cheapest way to connect things: cables, pipes, family histories and folders on a computer. Counting them is the first real triumph of the subject.
+ The leaf lemma | Every tree with at least two dots has {a:at least two} {g:dots with a single line}. | It lets you take trees apart piece by piece. Most proofs about trees start here.

@ 5
Symmetry cuts work down. A chemist who knows the symmetries of a molecule can predict which atoms behave alike.
+ The orbit rule | The number of symmetries equals {a:the number of places a dot can go} times {a:the number of symmetries that keep it fixed}. | It lets you count thousands of symmetries by looking at a single dot.
+ Symmetry and notes | If a network has a symmetry that needs {a:three or more steps} to repeat, then some {a:eigenvalue occurs more than once}. | So symmetry leaves its mark on the spectrum of lesson 7.

@ 6
Whoever has a new idea about networks tries it on this one first. It is small enough to know well and strange enough to be a real test.
+ Pairs as dots | If you use {a:pairs out of $n$ things}, joined when they are disjoint, you get a {g:family of very symmetric networks}. | The Petersen graph is the member for 5. László Lovász found how many colours they all need, with the help of topology.

@ 7
This one idea runs through everything that follows, and through much of science. The shape of a sound, the energy of an atom and the ranking of web pages are all patterns in balance.
+ Eigenvalues are caught between degrees | {a:No eigenvalue} is larger in size than the {g:highest degree}. | A dot’s neighbours cannot add up to more than their number times the largest value around.
+ Patterns stand at right angles | Two patterns with {a:different eigenvalues} have {a:product sum zero}: multiply them dot by dot, add up, and everything cancels. | So the pure patterns do not disturb each other, and mixtures can be taken apart cleanly.

@ 8
A long list of connections shrinks to a few numbers that answer real questions. That is what makes huge networks manageable.
+ Few steps, few notes | If any dot can be reached from any other in {g:$D$ steps}, and $D$ is the smallest such number, there are {a:at least $D + 1$ different eigenvalues}. | So a network with few different notes must be compact.

@ 9
It shows honestly where the method ends. Knowing what a tool cannot see is part of knowing the tool.
+ Switching (Godsil and McKay, 1982) | There is a simple recipe that {g:rewires part of a network} and leaves {a:the whole spectrum unchanged}. | It explains most of the known twins.

@ 10
It gives a fair ranking where everything depends on everything else. Search engines, sports tables and studies of epidemics use it.
+ The limits of the top note | The {a:largest eigenvalue} lies between the {g:average degree} and the {g:highest degree}. | For a quick estimate you just need to count lines.

@ 11
Small, reliable inequalities are the working tools of mathematics. This one appears in nearly every proof of part 4.
+ The Courant–Fischer Principle | Each eigenvalue is the {a:best value} of a simple {a:tug of war} between smooth and rough patterns. | It is the reason for interlacing, and it allows estimates without solving anything.
+ Cvetković’s Bound | A group of dots with {g:no two joined} can have {a:at most as many members} as there are eigenvalues that are {a:not negative}, and also at most as many as are {a:not positive}. | You just count signs, and you have a limit.

@ 12
Timetables, radio frequencies and the memory of computer chips are all colouring problems. To know that you cannot do better saves endless searching.
+ Brooks’s Theorem (1941) | A network in one piece needs {a:no more colours than its highest degree}, unless it is a {g:ring of odd length} or has {g:all possible lines}. | In those two cases it needs just one more.

@ 13
Whatever spreads or evens out on a network follows this table: heat, news, opinions, water pressure.
+ Roughness adds up line by line | The {a:roughness} of a pattern is the sum over all {g:lines} of the {a:squared difference} of its two ends. | From this simple fact follow nearly all theorems of part 3.

@ 14
It tells how many ways a network has to stay in one piece. That is a measure of how reliable it is.
+ The Cauchy–Binet Formula | The determinant of a {a:product of two tables} is a sum over {a:all square pieces} of the first times the matching pieces of the second. | It is the engine behind Kirchhoff’s theorem: each skeleton contributes exactly 1.

@ 15
It measures closeness as we feel it: many weak ties can count as much as a strong one.
+ Rayleigh’s Law | If you {g:add a line} or make one stronger, {a:no effective resistance ever grows}. | It sounds obvious, but it is a powerful tool. With it one can compare complicated networks with simple ones.
+ Foster’s Theorem (1949) | The {a:resistances of all lines} of a network in one piece add up to the {a:number of dots minus one}. | So on average a line in a dense network matters very little.

@ 16
Shuffling cards, mixing gases, choosing samples and exploring the web are all random walks. The spectrum says when you may stop.
+ Pólya’s Theorem (1921) | On an endless {g:flat grid} a wanderer {a:always comes back}. In an endless {g:three-dimensional grid} there is a {a:chance of about 66 percent of never returning}. | “A drunk man will find his way home, but a drunk bird may be lost forever.”

@ 17
Every network fails first where it is thin. This is a method for finding the place before it breaks.
+ Fiedler’s Theorem (1975) | In a network in one piece, the dots where the second pattern is {a:zero or positive} always form {g:one connected piece}. | So the cut never produces a scatter of small bits on that side.

@ 18
A good picture lets people see what a table hides. Subway plans, circuit boards and maps of science are made in this way.
+ Euler’s Formula | For a network in one piece, drawn without crossings, {g:dots − lines + regions} is always {a:2}. | It limits how many lines a flat network can have: at most three times the dots, minus six.
+ Kuratowski’s Theorem (1930) | A network can be drawn without crossings unless it contains {g:five dots all joined}, or {g:three houses joined to three wells}, perhaps with extra dots on the lines. | So just two patterns are to blame for all crossings.

@ 19
It joins the two halves of the subject: symmetry and connection. Puzzles, crystals and computer networks can all be drawn like this.
+ When a circle hangs together | A circular network with $n$ dots and jumps $a$ and $b$ is {g:in one piece} exactly when {a:no number greater than 1 divides} $n$, $a$ and $b$ together. | A first example of number theory in networks.

@ 20
Perfect fairness is rare, and algebra can say how rare. Such networks are used to plan fair experiments and tournaments.
+ The conference condition | If the two other eigenvalues of a strongly regular network are {a:irrational}, they occur {a:equally often}, and the network has {a:$4μ + 1$ dots}, each joined to {g:half of the others}. | The pentagon is the smallest example. All others have whole eigenvalues.
+ Opposites are strongly regular too | Draw {g:exactly the missing lines} of a strongly regular network, and you get {a:another one}. | So they come in pairs. The pentagon is its own partner.

@ 21
Designers of supercomputers face this question: as many processors as possible, few cables each, and short routes.
+ The Moore bound | If every dot has at most $d$ lines and {g:$k$ steps} are always enough, the number of dots is at most {a:$1 + d + d(d-1) + … + d(d-1)^{k-1}$}. | For more than two steps, apart from rings, it is never reached with three or more lines per dot.

@ 22
Without error correction there would be no mobile phones, no discs and no pictures from Mars.
+ The sphere-packing bound | If a code repairs $e$ mistakes, the {g:balls of radius $e$} around its words {a:do not overlap}. So there are at most as many code words as such balls fit into the cube. | The Hamming code reaches this limit exactly.
+ The MacWilliams Identity (1963) | The {a:distances} in a linear code determine the distances in its {a:partner code}, by a simple formula. | You can study a huge code through a small one.

@ 23
It is a perfect example of a hidden network. A question about space becomes a question about dots and lines.
+ Eigenvalues cannot crowd | In a network in one piece with {a:limited degrees}, the {a:second eigenvalue} can occur only for a {a:vanishing share} of the dots. | This lemma from 2019 was the missing key. It has since been used for quite different problems.

@ 24
It was the birth of the theory of communication without error. The method behind it is now used all over computer science to approximate hard problems.
+ Theta multiplies | The {a:theta number} of a {g:product of two networks} is the {a:product of their theta numbers}. | That is why longer blocks cannot beat the limit.

@ 25
The internet, codes and secure computing need networks that are cheap and do not break. Expanders are the ideal, and algebra can certify them.
+ Expanders are compact | In an expander with $n$ dots, any two dots are {g:at most about $log n$ steps} apart, times {a:a fixed number}. | From a million dots to a billion, the routes become only half as long again.

@ 26
It shows how far apart things can meet: deep number theory tells how to wire a network.
+ Closed walks on a tree | On the {g:endless tree} with $d$ lines at each dot, the number of closed walks grows {a:like powers of $2√(d-1)$}. | Every real network has at least as many. That is the whole reason for the limit.

@ 27
It turned a puzzle about maps into algebra. A century later it led to a new link between counting and geometry.
+ Stanley’s Theorem (1973) | Put {a:$k = -1$} into the chromatic polynomial and ignore the sign. You get the number of ways to {g:direct all lines without a round trip}. | Nobody can colour with −1 colours, yet the answer makes sense.

@ 28
One object, many meanings: that is what mathematicians hope for. Physics, knots and networks turned out to share a formula.
+ Flat partners | A network drawn without crossings has a {g:partner}, with a dot in each region. Its Tutte polynomial is the same with {a:$x$ and $y$ exchanged}. | So colouring one network is the same problem as directing a flow in the other.

@ 29
Counting pairs matters in chemistry and physics. The well-behaved zeros led to some of the greatest successes of recent years.
+ Tutte’s Matching Theorem (1947) | Everybody can be {g:paired up} exactly when, however you remove {a:some number of dots}, there are {a:never more odd-sized pieces} left than dots removed. | It says exactly what can stand in the way of a perfect pairing.

@ 30
A child can play it, and yet it leads to the frontier. It is a model for avalanches and for how stresses spread.
+ Order does not matter | If dots that {a:have enough dollars} give in turn until none can, the {g:final position} is {a:always the same}, whatever the order. | Physicists call it the abelian sandpile. It shows how avalanches of every size arise by themselves.

@ 31
Chemists ask it about molecules, and chip makers about circuits. It is also a test case for what computers can do at all.
+ Colouring works almost always | For {a:almost every} large network, {g:a few rounds} of the colouring game are enough to tell {a:all dots apart}. | So difficult cases exist, but you will hardly ever meet one by chance.

@ 32
Quantum computers will need wires that carry fragile states. This theory says which wiring works by itself.
+ Transfer goes both ways | If a state travels {a:perfectly} from A to B, it also travels perfectly {g:from B to A}, in {a:the same time}. | And after twice the time it is back where it started.

@ 33
The largest networks can only be handled if you can make them smaller. This says that it is always possible.
+ Fast solving (Spielman and Teng, 2004) | Equations with a {a:Laplacian} can be solved in a time {a:nearly proportional to the number of} {g:lines}. | For general tables no method is known that comes close. It has made many other network methods fast.

@ 34
Open problems show what the tools are for. In this subject you can explain many of them to a friend with a pencil and a napkin.
