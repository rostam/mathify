---
title: Where parallel lines meet
part: 2
blurb: Adding a horizon to the plane, so no meeting point is ever lost.
---
Two different straight lines meet in one point. Except when they are parallel, and then they never meet. Exceptions are a nuisance, and artists found a way round this one before mathematicians did.

::: demo rails
Start by looking straight down at the track, then raise your head.
:::

Renaissance painters noticed that parallel lines in a scene must meet on the {g:horizon} of the painting. Mathematicians borrowed the idea. They took the ordinary flat plane and added a horizon to it.

## The rules of the new plane

- Every direction gets one new point, called a {g:point at infinity}.
- Parallel lines share a direction, so they share that point.
- All the new points together form one extra line, the horizon. It is also called the *line at infinity*.
- Going off one end of a line brings you back at the other end. A line has become a loop.

The result is called the {g:projective plane}.

::: theorem No more exceptions
In the projective plane, {g:any two different lines} meet in exactly {g:one point}.
:::

## Why it is true

If the lines were not parallel, they already met, and they point in different directions, so they do not meet again on the horizon. If they were parallel, they share a direction, which is exactly one point on the horizon. The horizon itself meets each ordinary line once, at that line's direction. There are no other cases.

## Old curves in a new light

Take a parabola. Its two arms get steeper and steeper until both point straight up, so they close up at a single point on the horizon. A hyperbola passes through the horizon at two points. An ellipse does not touch it.

So in the projective plane, all three are the {g:same closed loop}, just placed differently against the horizon. If you shine a torch at a wall and tilt it, the edge of the light changes from ellipse to parabola to hyperbola in the same way.

::: precise
Points of the projective plane are triples $[x : y : z]$, not all zero, where scaling all three by the same nonzero number gives the same point. Ordinary points are $[x : y : 1]$ and the horizon is $z = 0$.
:::

::: quiz
Where do the lines $y = x$ and $y = x + 1$ meet in the projective plane?
- [ ] Nowhere
- [x] At one point on the horizon
- [ ] At two points, one at each end
> They are parallel, so they share a direction. Both "ends" of a direction are the same point.

Which curve touches the horizon at just one point?
- [ ] Circle
- [x] Parabola
- [ ] Hyperbola
> Both arms of the parabola end up pointing in the same direction.
:::

::: recap
Add one point for every direction, and parallel lines meet like all others. The plane with its horizon is the projective plane.
:::
