---
title: Counting skeletons
part: 3
blurb: Kirchhoff’s theorem of 1847, found while thinking about wires.
---
A {g:spanning tree} is a skeleton of a network: it uses some of the lines, reaches every dot and has no loop. How many skeletons does a network have?

::: demo trees
Leaf through all the skeletons of a network.
:::

For small networks you can draw them all. A network with 20 dots may have more than you could draw in a lifetime. But there is a shortcut that needs only one calculation.

::: theorem The Matrix-Tree Theorem (Kirchhoff, 1847)
Take the {a:Laplacian} of a network, and strike out {a:one row and the column with the same number}. The {a:determinant} of what is left is the {g:number of spanning trees}, whichever dot you chose.
:::

The *determinant* is a number that can be calculated from a square table with a fixed recipe. A computer does it in a moment, even for thousands of dots.

There is another way to say it: multiply all the Laplacian eigenvalues apart from one zero, and divide by the number of dots.

## Cayley again

If all $n$ dots are joined to each other, the Laplacian eigenvalues are 0 once and $n$ for all the rest. So the number of trees is $n^{n-1}/n = n^{n-2}$. That is Cayley's formula from lesson 4, in one line.

## Why it matters

Each skeleton is one way of keeping a network connected. A network with many skeletons survives when a few lines fail. Gustav Kirchhoff needed them to calculate electric currents, which is where we go next.

::: precise
Every cofactor of $L$ equals the number $τ(G)$ of spanning trees, and $τ(G) = (1/n) λ_2λ_3…λ_n$ for the eigenvalues of $L$.
:::

::: quiz
How many skeletons does a ring of 7 dots have?
- [x] 7
- [ ] 1
> Remove any one of its 7 lines.

A network has no skeleton at all. What is wrong with it?
- [ ] It has too many lines
- [x] It is not in one piece
> A skeleton has to reach every dot.
:::

::: recap
One determinant counts all skeletons of a network. Cayley's formula is a special case.
:::
