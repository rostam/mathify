---
title: Roots on a circle
part: 1
blurb: Five fifth roots, and why no one had seen the other four.
---
What is the fifth root of 1? “One”, you say. True. But there are four more.

Multiplying adds angles. So look for a number of length 1 whose angle, taken five times, leads back to the start. A fifth of a full turn will do, 72°. Two fifths will do as well, and three, and four.

::: demo ca-roots
Pull the blue number. Where are its roots?
:::

::: theorem The n-th Roots
Every number except 0 has {a:exactly $n$} roots of order $n$. They are the {g:corners of a regular polygon} around zero.
:::

If you know one root, you get the others by turning. You take the ordinary root of the length, divide the angle by $n$, and then move on in equal steps.

## A regular heptagon as an equation

So the seven corners of a {g:regular heptagon} are simply the solutions of {a:$z^7 = 1$}. In this way a question about shapes became one about equations. In 1796 the eighteen-year-old Gauss used this to show that a regular polygon with *17* corners can be drawn with ruler and compass. Nobody had expected that. For 7 corners it is impossible, and this too can be seen from the equation.

## Roots that sort sounds

Your phone uses these points all the time. To take a sound apart into its tones, it multiplies the measured values by the corners of a regular polygon with, say, 1024 corners and adds up. Because so many of the corners are related by turns, one can save almost all of the work. This is the *fast Fourier transform*. Without it there would be no music streaming and no mobile phones as we know them.

::: precise
For $w = re^{iθ}$ with $r > 0$ the solutions of $z^n = w$ are $r^{1/n} e^{i(θ + 2πk)/n}$ for $k = 0, …, n - 1$. The $n$-th roots of unity form a cyclic group of order $n$.
:::

::: quiz
How many solutions does $z^4 = 16$ have?
- [ ] One
- [ ] Two
- [x] Four
> 2, $2i$, −2 and $-2i$. They form a square.

What do you get if you add all five fifth roots of 1?
- [x] 0
- [ ] 5
> The five arrows point evenly in all directions. If you turn the picture by 72°, the sum must turn too, and yet it stays the same. Only 0 does that.
:::

::: recap
Every number except 0 has exactly $n$ roots of order $n$. They sit at equal distances on a circle.
:::
