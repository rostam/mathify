---
title: Exactly one half
part: 27
blurb: A perfect game in the plane.
---
There is one case that can be solved completely. Now it is not the cells but {g:the connections} between dots that are open or closed.

Draw a second grid whose dots lie in the middle of the squares. Each connection of the first grid crosses exactly one of the second. Rule: {g:if the pink one is open}, {a:the blue one is closed}, and the other way round.

::: demo px-dual
Toss anew. Who gets through: pink from left to right or blue from top to bottom?
:::

**Always exactly one of the two gets through!** Never both, never neither. And if the chance is one half, both have the same prospects. The board is chosen so that it looks the same for both after a quarter turn. So pink wins with a chance of exactly {a:50 percent}, no matter how large the board is.

::: theorem Kesten's Theorem (1980)
For connections in the square grid, the threshold is {a:exactly 1/2}.
:::

It had been suspected for 20 years. The upper half was the hard one. And at 1/2 itself? In 1960 Theodore Harris had shown: **there all pieces are still finite.**

::: precise
On a rectangle of $(n + 1) × n$ dots the crossing probability at $p = 1/2$ is exactly $1/2$ for every $n$. Harris proved $θ(1/2) = 0$, where $θ(p)$ is the chance that a given dot lies in an infinite cluster.
:::

::: quiz
Can pink and blue both get through?
- [x] No, never
- [ ] Yes, often
> A pink path from left to right would have to cross a blue one from top to bottom.

What is the threshold for connections in the square grid?
- [x] Exactly one half
- [ ] About 0.5927
> That was the value for cells.
:::

::: recap
In the square grid pink and blue play a fair game. This is why the threshold is exactly 1/2, and at the threshold there is no infinite piece.
:::
