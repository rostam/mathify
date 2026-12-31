---
title: Nothing stays small
part: 4
blurb: Why gentle waves explode, and what this says about equations.
---
The sine wave goes gently up and down between −1 and 1, for ever. Surely this is a function that stays small? On the line it is. But look at what it does in the other direction!

::: demo ca-bounded
Enlarge the circle. Watch the largest value on it.
:::

::: theorem Liouville’s Theorem
A function that is holomorphic {g:on the whole plane} and {a:never exceeds a fixed limit} is {a:constant}.
:::

So you have to pay. Whoever is calm in one direction must run wild in another. Only constants are calm everywhere.

Why? The value at a point is an average over a circle, and the circle may be as large as you like. Take two points. Compared with a gigantic circle they lie practically at the same place, so they have practically the same average. If the values are bounded, the difference shrinks to nothing.

## The most famous consequence

::: theorem The Fundamental Theorem of Algebra
Every {a:polynomial} that is not constant has {g:at least one zero} in the plane.
:::

The proof is a little masterpiece. Suppose a polynomial has *no* zero. Then {a:1 divided by it} is holomorphic on the whole plane. Far out the polynomial is huge, so the fraction is tiny. So it is bounded. By Liouville it is constant. But then the polynomial is constant too, and that contradicts what we said. Done!

Notice what happened here. We introduced $i$ for *one* equation, $x^2 = -1$. And now *all* polynomial equations have solutions. You never need another new number.

Émile Picard went even further in 1879. A holomorphic function on the whole plane that is not constant takes on {a:every value}, with at most {a:one single exception}. For $e^z$ this exception is 0.

::: precise
If $f$ is entire and $|f| ≤ M$, Cauchy’s estimate gives $|f'(a)| ≤ M/r$ for all $r$, so $f' = 0$. If $|f(z)| ≤ C|z|^n$ for large $z$, then $f$ is a polynomial of degree at most $n$.
:::

::: quiz
A function is holomorphic everywhere and its values always stay within distance 100 of 0. What is it?
- [ ] A sine wave
- [x] A constant
> The sine only stays small on the line.

What does one divide by in the proof about polynomials?
- [x] By the polynomial
- [ ] By $i$
> If it had no zero, this would be allowed everywhere, and that leads to a contradiction.
:::

::: recap
Whatever is holomorphic on the whole plane and bounded is constant. From this it follows that every polynomial has a zero.
:::
