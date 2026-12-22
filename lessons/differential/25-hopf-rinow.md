---
title: Do straight lines ever end?
part: 5
blurb: When a shortest path is guaranteed.
---
On an ordinary flat plane there is always a shortest path between two points. Now remove a single point from the plane, exactly halfway between them. You can go around the gap as closely as you like, and each time a still shorter detour is possible. But the shortest one no longer exists.

::: demo complete
Drag the two points. When is there no shortest path?
:::

Notice what else has gone wrong. Someone who walks straight towards the gap must stop after a finite time. The world simply ends. A world in which this never happens is called {g:complete}.

::: theorem The Hopf–Rinow Theorem (1931)
Let a {g:connected world} be such that {a:no straight path ever ends}. Then any two points are joined by a {g:shortest path}, and it is a geodesic.
:::

## Two different good properties, one cause

That lines go on forever and that shortest paths exist sound like separate wishes. The theorem says that the first gives you the second.

Every closed world, such as a sphere or a doughnut, is complete. So is the hyperbolic plane, since its rim is infinitely far away.

## Why it is a turning point

From here on we can say: "take the shortest path from here to there, and look at the curvature along it." This is how nearly all theorems in this part are proved. The path carries local information about curvature from one end of the world to the other.

::: precise
For a connected Riemannian manifold these are equivalent: it is complete as a metric space; closed bounded sets are compact; the exponential map at some (then every) point is defined on the whole tangent space.
:::

::: quiz
Why is a plane with one point removed not complete?
- [x] A straight walk towards the gap must stop
- [ ] It has a hole, and complete worlds have none
> A doughnut has a hole too, yet it is complete. What matters is whether paths can run out of the world.

Is the hyperbolic plane complete?
- [x] Yes
- [ ] No, it ends at the rim of the disc
> The rim is infinitely far away. No one can ever reach it.
:::

::: recap
If you can always keep walking, there is always a shortest way. That lets curvature speak about the whole world.
:::
