---
title: A polynomial that counts colourings
part: 5
blurb: From maps of counties to a Fields Medal.
---
Lesson 12 asked for the *smallest* number of colours. George Birkhoff asked a cleverer question in 1912: with $k$ colours, in *how many ways* can you colour the network?

For a triangle there are $k$ choices for the first dot, then $k - 1$, then $k - 2$. So the answer is $k(k - 1)(k - 2)$.

::: demo chrome
Change the number of colours.
:::

::: theorem The Chromatic Polynomial
For every {g:network} there is {a:one polynomial} that gives the number of {g:colourings with $k$ colours}, for {a:every $k$} at once.
:::

## Remove and merge

How do you find it? Pick a line. Take the network *without* this line. Its colourings are of two sorts: either the two ends differ, or they are the same. The first are the colourings we want. The second are the colourings of the network in which the two ends are *merged*. So:

*colourings of the network = colourings without the line − colourings with its ends merged*.

Repeat until no lines are left. This trick, called *deletion and contraction*, will come back in the next lesson.

Birkhoff hoped to prove the four colour theorem in this way: no flat map has a polynomial that is zero at 4. It was proved in 1976 by other means, with a computer.

## The numbers in front

Write the polynomial out, such as $k^3 - 3k^2 + 2k$. Ignore the signs: 1, 3, 2. They rise and then fall. Ronald Read noticed in 1968 that it always seemed to be so.

::: theorem Huh’s Theorem (2010)
Ignoring signs, the {a:coefficients of a chromatic polynomial} always {a:rise to a peak and then fall}. They never go up again.
:::

June Huh proved it with tools from algebraic geometry, about shapes that nobody had expected to find in a colouring problem. He received the Fields Medal in 2022.

::: precise
$P(G, k) = P(G - e, k) - P(G/e, k)$. Huh proved the stronger statement that the absolute values $a_i$ of the coefficients are log-concave: $a_i^2 ≥ a_{i-1}a_{i+1}$.
:::

::: quiz
A network's polynomial gives 0 for $k = 3$. What does that mean?
- [x] Three colours are not enough
- [ ] It has three dots
> There is no way at all to colour it with three colours.

How many ways are there to colour a tree with $n$ dots with $k$ colours?
- [x] $k(k - 1)^{n-1}$
- [ ] $k^n$
> Start anywhere. Each new dot only has to differ from one neighbour.
:::

::: recap
A single polynomial counts the colourings for every number of colours. Its coefficients rise and then fall, for a deep reason.
:::
