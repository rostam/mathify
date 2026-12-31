---
title: Infinity is a point
part: 1
blurb: Roll up the plane into a ball, and one point is missing.
---
Walk away from zero, always straight on. To the right, to the left, upwards: in every direction you go on for ever. Do you end up in different places? In complex analysis the answer is: no. All ways out lead to *the same* point.

Put a {g:ball} in the middle of the plane. From its top, draw a straight line to any point of the plane. The line pierces the ball in exactly one place. So every number has its place on the ball. Only the top itself is left over.

::: demo ca-sphere
Move the shape outwards. Turn the ball with a pull.
:::

The further out a number lies, the closer it comes to the top. So it makes sense to call the top {a:∞}. The ball with this extra point is called the {g:Riemann sphere}.

::: theorem Circles Stay Circles
On the {g:ball} every {a:circle} and every {a:straight line} of the plane is a {g:circle}. The straight lines are those circles that {g:pass through ∞}.
:::

So a straight line is just a circle that happens to run through infinity. And two parallel lines do meet: at the top of the ball.

## What it is good for

Now you may divide by zero, at least sometimes: $1/z$ sends 0 to ∞ and ∞ to 0. On the ball, that is a half turn about a horizontal axis. Nothing tears and nothing is special. Many rules that had exceptions become simple on the ball.

Astronomers knew this picture long ago. The *astrolabe*, a star map made of brass, uses the same projection, because circles in the sky then stay circles on the map. And in a quantum computer the state of a single qubit is a point on this ball.

::: precise
Stereographic projection sends $z = x + iy$ to $(2x, 2y, |z|^2 - 1)/(|z|^2 + 1)$. It preserves angles. The Riemann sphere $ℂ ∪ {∞}$ is a compact Riemann surface with the charts $z$ and $1/z$.
:::

::: quiz
What is a straight line on the ball?
- [ ] A straight line
- [x] A circle through the top
> Both ends of the line come together at ∞.

Where do the numbers of length 1 lie in this picture?
- [ ] Near the top
- [x] On the equator
> The plane cuts the ball at the equator, and those points stay where they are.
:::

::: recap
With one extra point ∞ the plane becomes a ball. Straight lines are circles through this point.
:::
