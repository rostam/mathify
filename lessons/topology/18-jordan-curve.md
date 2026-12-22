---
title: Inside and outside
part: 3
blurb: The Jordan curve theorem, obvious and surprisingly deep.
---
Draw a {g:closed curve} that does not cross itself. It has an inside and an outside. A child can see that. But is the point in this picture inside or outside?

::: demo jordan
Drag the blue point and guess, before you check.
:::

There is a quick test. Walk in a straight line from the point to somewhere far away and count crossings. Each crossing switches between inside and outside. An {a:odd} number means you started inside.

::: theorem The Jordan Curve Theorem
Every {g:closed curve} in the plane that does not cross itself divides the plane into {a:exactly two pieces}, an inside and an outside.
:::

## Why does this need a proof?

Because curves can be terrible. There are closed curves so jagged that they have no direction at any point, and some that even cover a positive area. A straight line might cross such a curve infinitely often, and then the counting test is useless. Camille Jordan published a proof in 1887, and mathematicians argued for years about whether it was complete.

Homology settles it cleanly, for every curve and every dimension.

::: theorem Alexander Duality, a special case
Put a {g:shape} inside a sphere of dimension $n$. The {a:holes of the space around it} are determined by the {a:holes of the shape itself}.
:::

A circle has one loop. In the plane, that loop shows up as {a:one extra piece} of the surroundings: the inside. In space, a circle does not separate anything. There its loop shows up as {a:one loop around it}, the kind that catches on the string. And a sphere in space has one hollow, so it separates space into two pieces.

It does not matter how wildly the shape is placed. That is a strength, since it covers every curve. It is also a weakness: homology cannot tell a knotted string from an unknotted one, because both are circles.

::: precise
For a compact, locally contractible subset $K$ of $S^n$, the reduced homology $H_i(S^n - K)$ is isomorphic to the reduced cohomology $H^{n-i-1}(K)$. For arbitrary compact $K$ use Čech cohomology.
:::

::: quiz
From a point you cross the curve 6 times on the way out. Where did you start?
- [ ] Inside
- [x] Outside
> Even number: you switched sides six times and ended outside, so you began outside.

A circle floats in ordinary space. Does it separate space into two pieces?
- [ ] Yes
- [x] No
> You can walk around it, or through it. Only a closed surface can separate space.
:::

::: recap
A closed curve has an inside and an outside, always. Duality explains it: the holes of a shape determine the holes around it.
:::
