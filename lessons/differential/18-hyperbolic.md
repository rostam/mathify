---
title: A world with too much room
part: 3
blurb: Constant negative curvature, and a 2000-year-old question.
---
Euclid built geometry on a few rules. One of them seemed less obvious than the rest: through a point next to a line there is *exactly one* parallel. For 2000 years people tried to derive it from the other rules.

Around 1830 János Bolyai and Nikolai Lobachevsky independently saw the truth. It cannot be derived, because there is a world in which it is false and all the others hold. In that world the curvature is $-1$ everywhere. It is called the {g:hyperbolic plane}.

::: demo poincare
Drag the two points. The straight line between them is drawn as an arc.
:::

## How to read the picture

The whole endless world is drawn inside a disc. It is a map, so it distorts. Things near the edge look tiny, but for the people who live there they are full size. The edge itself is infinitely far away. Angles are drawn correctly.

The artist M. C. Escher used this picture for his *Circle Limit* prints, where the fish get smaller and smaller towards the rim.

::: theorem Hyperbolic geometry
In a plane of constant curvature {a:$-1$}, through a point beside a line there are {a:endlessly many} {g:lines that never meet it}. The angles of every triangle add up to {a:less than 180 degrees}, and its area is {a:exactly the shortfall}.
:::

So no triangle has an area larger than $π$, however long its sides are.

## Can you hold it in your hand?

You can crochet a small piece: add more and more stitches in each row, and it ruffles like a coral. But only a piece.

::: theorem Hilbert’s Theorem (1901)
The {g:complete} hyperbolic plane {a:does not fit} smoothly into ordinary 3-dimensional space without changing its distances.
:::

So here is a perfectly good world that cannot be seen from outside. To study it, we have to learn to do without an outside. That is the subject of part 4.

::: precise
On the unit disc the metric $4(dx^2 + dy^2)/(1 - x^2 - y^2)^2$ has $K = -1$. Its geodesics are arcs of circles that meet the rim at right angles.
:::

::: quiz
Why do Escher's fish shrink towards the rim?
- [x] The map distorts, but to the fish they are all the same size
- [ ] They are farther away from the viewer
> There is infinitely much room, and it must be squeezed into a finite disc.

How large can a triangle in the hyperbolic plane be?
- [ ] As large as you like
- [x] Its area is always less than $π$
> Area is the missing angle, and you cannot miss more than 180 degrees.
:::

::: recap
In a world of constant negative curvature there is too much room, and Euclid's rule of parallels fails. It is as consistent as our own geometry.
:::
