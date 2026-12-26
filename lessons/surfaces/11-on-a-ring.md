---
title: Life on a ring
part: 3
blurb: On the surface of a doughnut you can join seven dots, all with each other.
---
Paper and ball are not everything. Let us draw on the surface of a ring, the {g:torus}. Whoever is in someone’s way can now go through the hole.

In order to draw comfortably, we cut the ring open. It becomes a {g:square}. What leaves on the right comes back in on the left. What leaves at the top comes in at the bottom, as in some old computer games.

::: demo tg-seven
Choose a dot. It is joined to all six others, and nothing crosses.
:::

On paper five dots already are too many. On the torus *seven* fit! Every dot has six neighbours, that is all the others. The square is covered completely by 14 triangles.

::: theorem Seven dots on the torus
{g:$K_7$}, that is {a:seven dots} that are all joined, can be drawn on the {g:torus} {a:without crossings}. {g:$K_8$} cannot.
:::

What does the twin look like? It is a map with seven countries of which *each borders on every other*. Such a map needs seven colours. So the four colour theorem does not hold on the torus.

Percy Heawood found this map in 1890, in the same article in which he exposed Kempe’s mistake. He also proved that no map on the torus needs more than seven. For the ring this was settled 86 years earlier than for paper! On surfaces with holes colouring is, strangely, *easier* to understand.

::: precise
Label the triangular lattice by $a + 3b$ mod 7. The quotient by the sublattice of label 0 is the triangulation of the torus by $K_7$ with $V - E + F = 7 - 21 + 14 = 0$. $K_8$ has 28 edges, but on the torus $E ≤ 3V = 24$.
:::

::: quiz
You leave the square at the top. Where do you come back in?
- [x] At the bottom
- [ ] On the left
> Top and bottom edge are glued together, and so are left and right.

How many colours can a map on the torus need?
- [ ] Four
- [x] Seven
> There is a map with seven countries that all touch each other.
:::

::: recap
On the torus seven dots can all be joined without crossings. So maps there sometimes need seven colours.
:::
