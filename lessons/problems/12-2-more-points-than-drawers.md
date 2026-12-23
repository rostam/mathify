---
title: More points than drawers
part: 12
blurb: Why good fractions always exist.
---
If you put four socks into three drawers, two of them end up in the same drawer. This childishly simple idea proves something about every number.

Walk round a circle whose circumference is 1. Take a step of length π, then another, and mark {g:each stop}. Whole laps do not count. Now divide the circle into as many {a:drawers} as you have taken steps. With the starting point there is **one stop more than there are drawers**. So two stops share a drawer and lie very close together.

::: demo px-drawers
Take more steps. The two closest stops give a good fraction.
:::

Say that stop 1 and stop 8 are close. Between them lie 7 steps, so 7 steps of length π are nearly a whole number of laps, namely 22. And that means: π is nearly 22/7.

::: theorem Dirichlet's Theorem (1842)
For every number that is not a fraction there are {a:infinitely many} {g:fractions $p/q$} that miss it by less than {a:$1/q^2$}.
:::

So squared accuracy comes for free: with a bottom number of 100 there is a chance of an error below one in 10,000. The question is now: **does π allow more than that?**

::: precise
Among the numbers $0, x, 2x, …, Nx$, reduced modulo 1, two lie in the same interval of length $1/N$. Their difference gives $|qx − p| < 1/N$ with $1 ≤ q ≤ N$, hence $|x − p/q| < 1/q^2$.
:::

::: quiz
Why do two stops share a drawer?
- [x] There is one stop more than there are drawers
- [ ] π is irregular
> The same argument works for every number.

What do two close stops tell you?
- [x] Some number of steps is nearly a whole number of laps
- [ ] π is a fraction
> Nearly, but never exactly.
:::

::: recap
By the drawer principle every number has infinitely many fractions that miss it by less than one divided by the square of the bottom number.
:::
