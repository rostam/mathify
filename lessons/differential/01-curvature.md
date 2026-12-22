---
title: The circle that fits best
part: 1
blurb: How to turn “how bent is it?” into a number.
---
Ride a bicycle along a winding path. On a straight stretch the handlebars point ahead. In a gentle bend you turn them a little, and in a sharp bend a lot. Your hands are measuring something: how strongly the {g:path} bends *right here*.

This course is about that feeling, made exact. It starts with bends in a line and ends with the shape of the universe.

## Circles are the rulers

A {g:circle} bends by the same amount everywhere. A small one bends sharply and a large one gently. So we give a circle of radius $r$ the {a:curvature} $1/r$. Radius 2 gives one half, radius 10 gives one tenth.

For any other curve, look at one point and find the circle that hugs the curve most closely there. The curvature of the curve at that point is the curvature of that circle.

::: demo osculate
Slide along the curve and watch the best circle change.
:::

::: theorem Curvature
At each point of a smooth {g:curve} there is one {g:best-fitting circle}, or a straight line. If its radius is $r$, the {a:curvature} there is {a:$1/r$}. A straight line has curvature {a:0}.
:::

## Why it is a good measure

You need no grid and no compass direction. Turn the paper or move it, and the curvature stays the same. It belongs to the shape.

You can feel it too. In a car at steady speed, the push to the side is the curvature times the square of the speed. Twice as sharp, twice the push. Twice as fast, four times the push.

::: precise
For a curve walked at unit speed with position $c(s)$, the curvature is $κ(s) = |c″(s)|$, the length of the acceleration.
:::

::: quiz
Which circle has the larger curvature?
- [x] One of radius 1
- [ ] One of radius 5
> Small circles bend more sharply: 1 against one fifth.

What is the curvature of a straight road?
- [ ] 1
- [x] 0
> A straight line is like a circle with an endlessly large radius.
:::

::: recap
Curvature says how sharply something bends at one spot. Compare with the circle that fits best, and take one divided by its radius.
:::
