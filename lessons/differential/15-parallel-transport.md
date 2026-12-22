---
title: Carrying an arrow home
part: 3
blurb: You never turn it, yet it comes back turned.
---
Here is an experiment. Stand at the North Pole with an arrow pointing towards Greenwich. Carry it down to the equator without ever turning it. Then walk along the equator, a quarter of the way round, still without turning the arrow. Then walk back up to the pole.

You never turned the arrow. But when you compare it with its old direction, it has turned by 90 degrees.

::: demo transport
Choose how far to walk along the equator. Then make the trip.
:::

This careful carrying is called {g:parallel transport}. On a flat floor the arrow always comes home unchanged. On a curved surface it does not.

::: theorem The arrow measures the curvature inside
Carry an arrow around a {g:closed loop} that surrounds a simple region. It comes back {a:turned by the total Gaussian curvature} of the region.
:::

On a ball of radius 1 the turn is the area inside the loop. The loop above cuts out one eighth of the ball, which has area $π/2$, and that is 90 degrees.

## A pendulum shows it

In 1851 Léon Foucault hung a heavy weight on a long wire in Paris. As the day went on, the direction of its swing slowly turned. The usual explanation is that the Earth turns underneath. Here is a geometer's version: the Earth carries the pendulum once around a circle of latitude, and its direction is carried along in parallel. In Paris it turns by about 271 degrees in a day. If curvature did not exist, it would come back exactly.

## Why it matters so much

Here is a way to compare directions at *different* places. On a curved surface there is no natural answer to "is your north the same as mine?". It depends on the path between us. Physicists later found that forces work in the same way (lesson 31).

::: precise
A tangent vector field $V$ along a curve is parallel if the tangential part of its derivative vanishes. The rotation around the boundary of a disc $D$ is $∫_DK dA$, the holonomy.
:::

::: quiz
You carry an arrow around a loop on a flat table. How has it turned when you return?
- [x] Not at all
- [ ] By 360 degrees
> There is no curvature inside the loop, so nothing changes.

You carry an arrow around a loop on a saddle. What happens?
- [x] It turns, but in the opposite sense compared with a ball
- [ ] Nothing
> Curvature is negative there, so the turn is negative too.
:::

::: recap
Carry an arrow around a loop without turning it. How much it has turned at the end tells you the curvature inside.
:::
