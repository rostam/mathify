---
title: Pull it tight
part: 1
blurb: Rubber bands that find the shortest way round.
---
Lay a rubber band around the waist of an hourglass and let go. It slides to the narrowest place and stays there. A path that cannot be shortened by small changes is called a {g:geodesic}. On a flat sheet it is a straight line, and on a globe it is part of a great circle.

::: demo tight
Let the band pull itself tight. Its length can only fall.
:::

We are interested in {g:closed geodesics}: bands that come back to their start without a kink.

::: theorem One tight loop for every loop
On a closed {g:saddle surface} every loop that {g:cannot be shrunk to a point} can be pulled tight to {a:exactly one closed geodesic}. It is the {a:shortest} loop of its kind.
:::

"Exactly one" is special to the saddle world. On a torus you can shift a tight loop sideways, and it stays tight. On a saddle surface it is caught at its waist.

## From loops to numbers

This is the first great translation of the course. A loop is a wobbly thing. Yet each kind of loop has *one* number: the length of its tight version. If you change the shape of the surface, these numbers change. So the lengths of loops are like the readings of many instruments, and they describe the shape.

Physicists also know these loops. They are the paths of a particle that runs forever without friction and returns to its start.

::: precise
On a closed hyperbolic surface each nontrivial free homotopy class contains a unique closed geodesic. If the class corresponds to a matrix $A$ in $SL(2, R)$, its length $ℓ$ satisfies $2cosh(ℓ/2) = |tr A|$.
:::

::: quiz
What is a closed geodesic?
- [x] A loop that is pulled as tight as possible and has no kink
- [ ] Any circle
> A small change can only make it longer.

How many tight versions does a loop on a saddle surface have, if it cannot be shrunk to a point?
- [x] Exactly one
- [ ] Many
> It slides into the one waist of its kind.
:::

::: recap
Every loop on a saddle surface has exactly one tight version. Its length is a number that tells us something about the shape.
:::
