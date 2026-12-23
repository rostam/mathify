---
title: A sum that never changes
part: 3
blurb: The strange identity that set everything in motion.
---
In 1991 Greg McShane found something odd in his doctoral thesis. Take the torus with a cusp, in any shape. Look at *all* its {g:simple tight loops}. There are infinitely many, with lengths $ℓ_1, ℓ_2, ℓ_3, …$. For each one, work out $1/(1 + e^ℓ)$. Long loops contribute almost nothing. Now add up.

::: demo identity
Change the shape. The single bars change, but what about the sum?
:::

::: theorem McShane’s Identity (1991)
On {g:every torus with a cusp}, the sum of {a:$1/(1 + e^ℓ)$} over all {g:simple closed geodesics} is {a:exactly 1/2}.
:::

If you squeeze one loop, others get longer, in such a way that the sum is always the same.

## Where does 1/2 come from?

Stand at the cusp and send out a straight ray in each direction. Most rays sooner or later hit themselves. Those that do not are so rare that they have total width {a:zero}. So the directions fall into gaps, and each simple loop has its own gaps. The widths of the gaps must add up to the whole circle of directions. That is the identity: *a circle cut into pieces, one piece for each loop*.

## Mirzakhani's step

As a doctoral student she extended the identity to {g:all saddle surfaces with openings}. There the pieces do not belong to single loops but to {g:pairs of pants} that contain a given opening. It was the first step of her thesis. The second step was to see what the identity is good for.

::: precise
Mirzakhani: for a surface with geodesic boundaries of lengths $L_1, …, L_n$, the sum of $D(L_1, x, y)$ over pairs of pants with sides $x, y$ and the first boundary, plus the sum of $R(L_1, L_i, x)$ over pants with two boundaries, equals $L_1$. The width zero of the exceptional set is due to Birman and Series.
:::

::: quiz
What happens to the sum if you change the shape of the torus?
- [x] Nothing
- [ ] It grows with the area
> It is 1/2 for every shape.

What do the terms of the sum stand for?
- [x] Pieces of the circle of directions at the cusp
- [ ] Pieces of the loops
> Each simple loop owns some of the directions, and together they fill the circle.
:::

::: recap
Over all simple loops, a certain sum is always 1/2. Mirzakhani extended this identity to all saddle surfaces.
:::
