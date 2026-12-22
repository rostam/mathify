---
title: A ruler at every point
part: 4
blurb: Riemann’s idea that made geometry free.
---
An atlas tells you which points are neighbours. It does not tell you how far apart they are. For that, Riemann attached a small ruler to every point: the {a:metric}, which we met with the ants in lesson 10. Now it works in every dimension and needs no surrounding space.

::: demo metric
Each ellipse shows how far you get in one second, in every direction. Pick a world, then drag the point.
:::

Any smooth choice is allowed. So the same set of points can carry many geometries. The disc of lesson 18 is flat with one ruler and hyperbolic with another.

::: theorem A ruler always exists
Every smooth {g:manifold} can be given a {a:Riemannian metric}. With it come lengths, angles, volumes, geodesics and curvature.
:::

## Carrying arrows, the one right way

To compare arrows at neighbouring points we need parallel transport. Is there one right way to do it?

::: theorem The Fundamental Theorem of Riemannian Geometry
For every {a:metric} there is {a:exactly one} way of carrying arrows that {g:keeps lengths and angles} and {g:has no twist}.
:::

So you only have to choose the ruler. Everything else follows.

## Was the outside needed after all?

Riemann's worlds are abstract. Did we gain any new ones that could never sit in ordinary flat space of some dimension?

::: theorem Nash’s Embedding Theorem (1956)
Every {g:Riemannian manifold} fits into {g:flat space} of a {a:high enough dimension} with all its distances unchanged.
:::

So there are no new ones. But the space may need many dimensions, and the inside view is nearly always simpler. John Nash, the same man who studied balance in games, proved this after a colleague had dared him to.

::: precise
A Riemannian metric is a smooth choice of inner product $g_p$ on each tangent space. The Levi-Civita connection is the unique one with $∇g = 0$ and zero torsion.
:::

::: quiz
How many geometries can one manifold carry?
- [ ] Exactly one
- [x] Endlessly many
> Each choice of rulers gives another one.

What does Nash's theorem say?
- [x] Every curved world could sit inside a flat space, if there are enough dimensions
- [ ] Every curved world is really flat
> The world stays curved. Only its surroundings are flat.
:::

::: recap
Give every point a ruler and you have a geometry. How to carry arrows, what is straight and what is curved all follow from it.
:::
