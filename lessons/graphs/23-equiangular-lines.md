---
title: Lines that all meet at the same angle
part: 4
blurb: A question from pure geometry, answered by networks.
---
Draw lines through one point so that any two of them make the same angle. In the plane you can have three, 60 degrees apart. How many can you have in space?

::: demo lines
Compare the arrangements. Drag to turn them.
:::

The best answer in space is six: the diagonals of an icosahedron. In higher dimensions it becomes hard.

## The network inside

Choose an arrow along each line. Any two arrows make either the given angle or its complement to 180 degrees. So we have a network: a dot for each line, joined if the angle between the arrows is *obtuse*.

The numbers that describe how the arrows are placed form a table, and that table is almost the adjacency matrix. That the lines fit into a space of dimension $n$ becomes a statement about *eigenvalues*: one of them has to occur very often.

::: theorem Gerzon’s Bound
In {g:$n$-dimensional space} there are {a:at most $n(n + 1)/2$} lines that all meet at the {g:same angle}.
:::

In dimension 3 that is 6, so the icosahedron is perfect. The limit is reached in dimensions 2, 3, 7 and 23, and no other case is known.

## A breakthrough

What if the angle is fixed and the dimension grows? This was settled in 2019 by Zilin Jiang, Jonathan Tidor, Yuan Yao, Shengtong Zhang and Yufei Zhao. Three of them were students at the time.

::: theorem Equiangular Lines with a Fixed Angle (2019)
For a {a:fixed angle}, the largest number of lines grows {a:in proportion to the dimension}. The factor is given by the {g:smallest network} that has a certain {a:largest eigenvalue}.
:::

At the heart of the proof is a new fact about networks: if the degrees are limited, the *second* eigenvalue cannot occur too often.

Such line systems are used in signal processing. A similar system with complex numbers would be ideal for measuring quantum states.

::: precise
Unit vectors with inner products $±α$ have Gram matrix $I + αS$, with $S$ the Seidel matrix of a graph. It is positive semidefinite of rank at most $n$, so $-1/α$ is an eigenvalue of $S$ with multiplicity at least $N - n$.
:::

::: quiz
How many equiangular lines fit at most into ordinary space?
- [x] 6
- [ ] 3
> They are the six long diagonals of the icosahedron.

What do the dots of the network stand for here?
- [x] The lines
- [ ] The angles
> Two dots are joined if the arrows on the two lines make an obtuse angle.
:::

::: recap
Lines with equal angles hide a network. How many there can be is a question about its eigenvalues.
:::
