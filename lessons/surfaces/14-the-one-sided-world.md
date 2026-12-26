---
title: The one-sided world
part: 3
blurb: In the projective plane six dots can all be joined.
---
The simplest surface with a crosscap is the {g:projective plane}. You can draw it as a disc: whoever leaves at the edge comes back in at exactly the *opposite* point.

::: demo tg-disc
Choose a dot. Lines that leave at the edge continue on the opposite side.
:::

Here {a:six} dots can all be joined to each other. The picture comes from a solid with 20 triangles, the icosahedron. It has 12 corners. If you treat opposite corners as *one* dot, six dots remain, with 15 lines and 10 triangles. The count gives 6 − 15 + 10 = {a:1}. That is right for one crosscap.

::: theorem Six dots, six colours (Tietze, 1910)
On the {g:projective plane} {a:six dots} can all be joined without crossings. Every map there can be coloured with {a:six colours}, and sometimes six are needed.
:::

This world was first studied by painters. In a perspective picture parallel rails meet at the horizon. If you add this horizon to the plane, you get the projective plane. The [course on algebraic geometry](06-projective-plane.html) shows why equations feel at home there.

On this surface our two culprits, $K_5$ and $K_{3,3}$, can be drawn without crossings. So here there must be *other* culprits. In lesson 23 you will find out how many.

::: precise
$K_6$ is the 1-skeleton of the hemi-icosahedron, the quotient of the icosahedron by the antipodal map. $χ(N_1) = 1$, so $E ≤ 3V - 3$, and the average degree is less than 6, which gives the bound 6 on the chromatic number.
:::

::: quiz
You leave the disc at the top right. Where do you come back in?
- [x] At the bottom left
- [ ] At the top left
> Always at the opposite point.

What does the picture of the six dots come from?
- [x] From the icosahedron, with opposite corners made one
- [ ] From a cube
> 12 corners become 6 dots.
:::

::: recap
In the projective plane opposite edge points are the same. Six dots can all be joined there, and maps need up to six colours.
:::
