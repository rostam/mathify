---
title: A map on which every point is a shape
part: 2
blurb: Moduli space, the stage for everything she did.
---
Imagine a map of all possible triangles. Each point of the map stands for one triangle, and points close together stand for triangles that look nearly alike. Mathematicians love such maps. For surfaces, the map is called {a:moduli space}.

Let us begin with flat tori. Take a parallelogram and glue the opposite sides. How many different shapes are there, if size does not matter?

::: demo tori
Change the parallelogram. The point on the right shows where its torus lives on the map.
:::

::: theorem The map of flat tori
Every {g:flat torus} is a point in {a:one region}: above the unit circle, between two vertical lines. Its sides are glued together. {a:Different points} of this region mean {g:different tori}.
:::

Notice the narrow tower at the top. It goes up forever. Up there are the very long, thin tori. So the map has no end, but its area is finite if you measure it in the right way.

## The same for more holes

For surfaces with $g$ holes, the map has $6g - 6$ dimensions, one for each dial from lesson 7. Nobody can picture 6 dimensions. Yet we can ask sensible questions: how large is it? What does it look like far out? How can one travel in it?

Bernhard Riemann already thought about this space in 1857. The word *moduli* is his.

::: precise
The moduli space of flat tori up to scaling is $H/SL(2, Z)$, the upper half-plane modulo integer matrices. $M_g$ has real dimension $6g - 6$ for $g ≥ 2$. It is an orbifold, not compact.
:::

::: quiz
What is a point of moduli space?
- [ ] A point on a surface
- [x] A whole surface with its shape
> The map collects all shapes, one point for each.

What lies far up in the tower of the map of tori?
- [x] Very long, thin tori
- [ ] Very large tori
> Size is not counted, only shape.
:::

::: recap
Moduli space is a map of all shapes. Each point of it is a whole surface.
:::
