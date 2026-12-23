---
title: A curve that can add
part: 8
blurb: Two points make a third.
---
Now take an equation with a cube, for example $y^2 = x^3 - 2$. Such curves are called {g:elliptic curves}. The point (3, 5) lies on it, because $25 = 27 - 2$. How do you find more?

Draw the line that touches the curve at (3, 5). It meets the curve in one more place. Mirror that point at the axis. The result is a **new point with fractions**: (129/100, 383/1000), up to the sign.

::: demo px-chord
Take the point again and again. Watch the fractions grow.
:::

In the same way two different points give a third: draw the line through both, take the third meeting point and mirror it. So points can be **added**. It really works like adding numbers. The order does not matter, and there is a zero.

::: theorem The Mordell–Weil Theorem (1922)
On an {g:elliptic curve} all points with fractions can be made by adding from a {a:finite set} of starting points.
:::

The fractions become monstrous very quickly. After a few steps they have hundreds of digits. No table could hold them. But the short list of starting points contains them all.

::: precise
$E(ℚ) ≅ ℤ^r ⊕ T$ with a finite group $T$. Mazur showed in 1977 that $T$ is one of 15 groups. The number $r$ is called the rank.
:::

::: quiz
How do you add two points?
- [x] Line through both, third meeting point, mirror it
- [ ] Add their coordinates
> The sum of the coordinates would not lie on the curve.

What does Mordell's theorem say?
- [x] A finite number of starting points is enough
- [ ] There are only finitely many points
> There may be infinitely many, but they come from a finite set.
:::

::: recap
On an elliptic curve points can be added with a ruler. All points with fractions come from a finite number of starting points.
:::
