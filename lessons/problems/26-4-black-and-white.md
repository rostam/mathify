---
title: Black and white
part: 26
blurb: Barnette's extra condition.
---
What was wrong with Tutte's solid? It contains faces with an {a:odd} number of corners, for example pentagons. In 1969 David Barnette asked what happens if one forbids them: **every face should have 4, 6, 8 or another even number of corners.**

Then the corners can be coloured {g:black and white} so that every edge goes from black to white. On the cube this works. On Hamilton's solid with its pentagons it does not.

::: demo px-checker
Choose a solid. Can its corners be coloured black and white?
:::

::: theorem Even faces
A network {g:without crossings} can be coloured black and white exactly if {a:every face has an even number of corners}.
:::

If also three edges meet at each corner, then even the **faces** can be coloured with only three colours, as you can see in the figure. So these solids are especially orderly.

Barnette suspected: every such solid has a round trip. For more than 50 years this was checked in many cases. It was right for all solids with up to 90 corners, and for those with small faces.

::: precise
Barnette's conjecture: every cubic, bipartite, planar, 3-connected graph is Hamiltonian. For planar cubic graphs, bipartite is equivalent to the faces being 3-colourable. Goodey (1975) treated the case of faces with 4 or 6 sides.
:::

::: quiz
What did Barnette demand in addition?
- [x] All faces have an even number of corners
- [ ] All faces are triangles
> A triangle has an odd number of corners.

Why does black and white fail on a pentagon?
- [x] Going round, the colours would not match at the end
- [ ] A pentagon has too few corners
> Black, white, black, white, black: then the last and the first are the same.
:::

::: recap
Barnette suspected that a round trip exists whenever all faces are even and three edges meet at each corner.
:::
