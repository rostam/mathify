---
title: The mirror in the middle
part: 3
blurb: Poincaré duality: holes come in matching pairs.
---
Look at the Betti numbers of a few {g:shapes}.

::: demo mirrorbars
Compare the left and the right half of each list.
:::

Nearly all of them read the same forwards and backwards. The one exception has a point where two spheres touch.

A shape that looks like ordinary flat space near every point is called a {g:manifold}. The surface of the Earth is one of dimension 2, since every place has a flat map. The universe seems to be one of dimension 3.

::: theorem Poincaré Duality
In a closed two-sided {g:manifold} of dimension $n$, there are as many {a:holes of size $k$} as {a:holes of size $n - k$}.
:::

## Why it is true: two maps of one country

Divide a surface into countries. Now make a second map: put a capital in each country and draw a road between capitals whenever two countries share a border.

- Each {g:country} becomes a point.
- Each {g:border} becomes a road crossing it.
- Each {g:corner} where borders meet becomes a region enclosed by roads.

So sizes 0, 1, 2 turn into 2, 1, 0. Both maps describe the same surface, so they must give the same holes. Therefore the holes of size $k$ and of size $2 - k$ match. In higher dimensions it works the same way.

The matching means something. A hole and its partner {g:cross each other exactly once}. On the doughnut, the loop round the ring and the loop through the hole are partners.

## What follows

- The Euler number of a closed manifold of {a:odd} dimension is always {a:0}. The terms cancel in pairs. So every such shape can be combed without a bald spot.
- On a closed two-sided surface the two ends of the list are both 1. So the middle holds all the information, and it is always {a:even}. That is why it equals twice the number of handles.
- A three-dimensional closed world without stuck loops has the same homology as the sphere. Is it a sphere? That is the subject of lesson 29.

::: precise
For a closed oriented $n$-manifold $M$, cap product with the fundamental class gives an isomorphism from $H^k(M)$ to $H_{n-k}(M)$. Without orientability it holds with coefficients mod 2.
:::

::: quiz
A closed two-sided manifold of dimension 4 has Betti numbers 1, 3, 5, … How do they continue?
- [x] 3, 1
- [ ] 5, 7
> The list mirrors in the middle: 1, 3, 5, 3, 1.

Why does the shape made of two touching spheres fail?
- [ ] It has too many holes
- [x] Near the touching point it does not look like a flat sheet
> So it is not a manifold, and the theorem does not apply.
:::

::: recap
In a closed manifold, holes of size $k$ and $n - k$ are partners that cross once. So the list of Betti numbers is a mirror image.
:::
