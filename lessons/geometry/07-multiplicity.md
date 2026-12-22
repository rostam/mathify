---
title: When one meeting counts twice
part: 2
blurb: Touching is different from crossing, and the count should say so.
---
We have rescued solutions that turned complex and solutions that ran off to infinity. One kind of loss remains: two solutions can merge into one.

::: demo tangent
Lower the line slowly until it only touches the bottom of the curve.
:::

At the moment of touching you see one point. But you watched two points come together there. If we count it as *two*, the total never jumps.

This count is called the {a:multiplicity} of the meeting point.

## Seeing it in the algebra

Take the {g:parabola} $y = x^2$ and the {g:line} $y = h$. They meet where $x^2 = h$.

- When $h = 4$: $x^2 - 4 = (x - 2)(x + 2)$. Two different factors, two points.
- When $h = 0$: $x^2 = x * x$. The same factor twice, one point counted twice.

The multiplicity is written in the algebra, even though your eye sees a single dot.

## A test: give it a nudge

There is an easy way to find a multiplicity. Move one of the shapes very slightly and see how many separate points the meeting breaks into, remembering to include complex ones.

- A clean crossing stays one point. Multiplicity 1.
- A simple touch breaks into two. Multiplicity 2.
- The line $y = 0$ meets $y = x^3$ with multiplicity 3. The curve hugs the line so closely that three points have merged.

::: theorem Counting survives a nudge
If you move two curves slightly, a {g:meeting point} of multiplicity $m$ breaks into meeting points whose multiplicities {a:add up to $m$}.
:::

A tangent line, the line that just grazes a curve, is now easy to define: it is a line whose meeting with the curve counts at least twice.

::: precise
For curves $f = 0$ and $g = 0$ meeting at a point $p$, the multiplicity is the dimension of the local ring at $p$ divided by the ideal $(f, g)$. For $y = x^2$ and $y = 0$ at the origin, that quotient has basis $1, x$, so the dimension is 2.
:::

::: quiz
A line crosses a circle cleanly at two places. What are the multiplicities?
- [x] 1 and 1
- [ ] 2 and 2
> Each clean crossing counts once. The total is 2, the same as the total for a line that touches.

What is the multiplicity where $y = x^4$ meets the line $y = 0$?
- [ ] 1
- [ ] 2
- [x] 4
> Nudge the line up a little and solve $x^4 = h$. There are four solutions, two ordinary and two complex.
:::

::: recap
Multiplicity records how many meeting points have merged into one. It keeps the total steady as shapes move.
:::
