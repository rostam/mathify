---
title: Stretch, shear, cut and paste
part: 5
blurb: One simple action on paper surfaces, with enormous consequences.
---
Take a flat surface made of paper polygons. Now stretch the *whole sheet* in one direction and squeeze it in the other, or push it sideways. Parallel sides stay parallel and equally long. So you can still glue them, and you have a new flat surface.

::: demo shear
Push the sheet sideways and stretch it. When is it the same torus as before?
:::

At first the new surface looks quite distorted. But remember that you may cut and paste. A long thin sheet can often be rearranged to a compact one. Now and then you even get the *same* surface that you started with.

::: theorem Stretching is a journey
All {a:stretchings and shears that keep the area} act on the {g:space of flat surfaces}. Starting from one surface, the places you can reach form its {g:orbit}.
:::

## Why anyone should want this

Suppose you want to know what a billiard ball does in the long run in one direction. Squeeze the surface in that direction. A long path becomes short! Squeeze again and again. So the *long-term behaviour of a ball* on one surface becomes a *journey through the space of all surfaces*.

::: theorem Masur’s Criterion (1992)
If this {g:journey} returns {a:again and again} to a {g:bounded part} of the space, then the {g:ball} is spread {a:perfectly evenly} over the surface.
:::

This is the same change of viewpoint as in part 4: to understand one surface, travel through all of them.

::: precise
$SL(2, R)$ acts on strata of translation surfaces by acting linearly on polygons in $R^2$. Its diagonal subgroup is the Teichmüller geodesic flow, and the upper triangular unipotent subgroup is the horocycle flow. Orbits project to complex geodesics in $M_g$.
:::

::: quiz
Why may you stretch the whole sheet?
- [x] Sides that were parallel and equally long remain so
- [ ] Lengths do not change
> So the same sides can be glued as before.

What does squeezing in the direction of the ball do?
- [x] It makes long paths short
- [ ] It stops the ball
> So one can study the far future of the ball.
:::

::: recap
Stretching and shearing carry one flat surface to others. The long run of a ball becomes a journey in the space of surfaces.
:::
