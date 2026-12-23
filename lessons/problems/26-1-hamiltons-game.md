---
title: Hamilton's game
part: 26
blurb: A journey round the world.
---
In 1857 the Irish mathematician William Rowan Hamilton invented a game. The board shows a solid with 20 corners, each named after a city. Task: **travel along the edges, visit every city exactly once and return home.**

::: demo px-tour
Tap one corner after another. Can you visit all of them and return?
:::

Such a journey is called {g:a round trip} or, in his honour, a Hamiltonian cycle. On Hamilton's solid there are several. On other networks there are none at all, and it is often very hard to tell.

::: theorem Dirac's Theorem (1952)
If in a network of {a:$n$ dots}, at least 3, every dot is joined to {a:at least half of the $n$ dots}, then there is {g:a round trip} through all of them.
:::

With many connections it is therefore easy. The exciting networks are the sparse ones, in which only **three** edges meet at each corner. The network on Hamilton's solid is of this kind.

::: precise
A Hamiltonian cycle is a closed path that visits every vertex exactly once. A graph is cubic if every vertex has degree 3. The board of the Icosian Game is the graph of the dodecahedron.
:::

::: quiz
What must a round trip do?
- [x] Visit every corner exactly once and return
- [ ] Use every edge exactly once
> That would be another task, which comes in the next lesson.

How many edges meet at each corner of Hamilton's solid?
- [x] 3
- [ ] 20
> There are 20 corners, and three edges meet at each.
:::

::: recap
A round trip visits every corner of a network once and returns. It is often hard to tell whether one exists.
:::
