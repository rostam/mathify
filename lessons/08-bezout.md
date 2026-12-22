---
title: Bézout’s theorem
part: 2
blurb: How many times do two curves meet? Multiply their degrees.
---
Everything in this part has been building towards one of the loveliest results in the subject. Two curves are drawn on a page. How often do they meet?

::: demo bezout
Choose two curves, then slide one of them. Compare what you see with what is promised.
:::

::: theorem Bézout’s Theorem
Two {g:curves} of degrees $d$ and $e$ meet in {a:exactly $d$ times $e$ points}, if you count complex points, points at infinity, and multiplicities. The only exception is when the curves share a whole piece.
:::

A line and a conic: 1 × 2 = 2. Two conics: 2 × 2 = 4. Two cubics: 3 × 3 = 9. You know the answer before you draw anything.

## Each repair was needed

Take away any one of the last three lessons and the theorem fails.

- **Complex numbers.** A line far away from a circle meets it in 2 complex points.
- **The horizon.** Two parallel lines meet in 1 point at infinity.
- **Multiplicity.** A tangent line meets a circle at 1 point, counted twice.

This is a habit of the whole subject. When a rule almost works, do not write a list of exceptions. Enlarge the world until the exceptions disappear.

## Why it is true

First check an easy case. Replace the curve of degree 3 by 3 separate lines and the curve of degree 2 by 2 separate lines. Each of the 3 lines crosses each of the 2 lines once, which gives 3 × 2 = 6 points.

Now slowly bend the lines into the curves you care about. By the last lesson, the count does not change when shapes are nudged. By the two lessons before it, no point can vanish or run away. So the answer is still 6.

## A small puzzle: two circles

Two circles meet in at most 2 points, but Bézout says 2 × 2 = 4. Where are the other two? They are on the horizon, at complex points. Every circle in the plane passes through the same two of them. They are called the *circular points*.

::: precise
If $C$ and $D$ are curves in the complex projective plane with no common component, the sum over all points $p$ of the intersection multiplicity $I_p(C, D)$ equals $deg(C) * deg(D)$.
:::

::: quiz
How many meeting points does Bézout promise for a curve of degree 4 and a curve of degree 5?
- [ ] 9
- [x] 20
- [ ] 45
> Multiply the degrees: 4 × 5 = 20.

You can only see 12 of them. What went wrong?
- [ ] The theorem fails for large degrees
- [x] Nothing. The others are complex, at infinity, or counted more than once
> The page only shows ordinary points. Bézout counts all of them.
:::

::: recap
Curves of degree $d$ and $e$ meet $d$ times $e$ times. The count is perfect once you count in a world without gaps.
:::
