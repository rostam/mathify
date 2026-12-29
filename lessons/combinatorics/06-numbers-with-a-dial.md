---
title: Numbers with a dial
part: 1
blurb: A counting formula that knows more than just how many.
---
In a grid of 3 rows and 4 columns, walk from one corner to the opposite one, only right and up. There are 35 ways. But 35 is a coarse answer. Some ways cut off a small area, others a large one. Can the formula remember this too?

::: demo ac-dial
Choose a path. The bars show how many paths have the same area.
:::

Yes. Give every path with area $A$ the term {a:$q^A$} and add up. Out comes a polynomial. The extra letter $q$ works like a dial. Set it to 1, and every term counts as one: you get the plain number 35. Any other setting shows more.

::: theorem Gauss’s Binomials
If you add up {a:$q^{area}$} for all {g:paths in a grid}, you get a {a:polynomial} that is a quotient of simple factors. For {a:$q = 1$} it gives the {a:number of paths}.
:::

Look at the bars. They are symmetric, for a path with area $A$ has a partner that leaves $A$ free on the other side. And they {a:rise to the middle and then fall}. Can you see why? Surprisingly this is much harder! James Joseph Sylvester proved it in 1878 with algebra. He was so delighted that he wrote he was about to solve a problem that had been waiting for a quarter of a century. A proof that only pairs paths was found by Kathleen O’Hara in 1990, more than a hundred years later.

The picture is also a partition: the pink boxes are a Young diagram that fits into the frame. So the polynomial counts partitions in a box by their size.

What about other settings of the dial? If $q$ is a prime number such as 2 or 3, the polynomial counts lines and planes in a finite geometry. If you turn it to $q = -1$ or further around the circle, something quite unexpected happens. That is the subject of lesson 9.

::: precise
$[n]_q = 1 + q + … + q^{n-1}$ and $[n]_q! = [1]_q[2]_q…[n]_q$. The Gaussian binomial $[n]_q!/([k]_q![n-k]_q!)$ is the generating function of partitions in a $k × (n - k)$ box. For a prime power $q$ it counts the $k$-dimensional subspaces of $F_q^n$. Its coefficients are symmetric and unimodal.
:::

::: quiz
What do you get for $q = 1$?
- [x] The plain number of paths
- [ ] Always 1
> Each path contributes 1, whatever its area.

What is easy to see in the bars, and what is hard?
- [x] The symmetry is easy, the rising and falling is hard
- [ ] Both are easy
> For the symmetry you turn the picture around. For the rise and fall one needed algebra for a long time.
:::

::: recap
An additional letter $q$ remembers the area while counting. For $q = 1$ you get the old number back, and all other values tell something new.
:::
