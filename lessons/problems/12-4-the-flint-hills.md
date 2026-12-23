---
title: The Flint Hills
part: 12
blurb: A sum that depends on fractions.
---
Here is a sum with a strange name. The writer Clifford Pickover made it known, and he named it after a range of hills in Kansas.

The $n$-th piece is {a:$1/(n^3 × sin^2 n)$}, and all the pieces for $n = 1, 2, 3, …$ are added up.

The cubes at the bottom make the pieces small, so the sum should stop growing. But the sine is almost zero whenever $n$ is **close to a multiple of π**. Then a piece explodes.

::: demo px-hills
Add more pieces. Where are the sudden cliffs?
:::

There are {g:cliffs} at 3, at 22 and at 355. They are old friends: 22/7 and 355/113. The cliff at 355 alone is larger than everything before it.

And now you can see the problem. After 355 nothing seems to happen for a long time. But perhaps far out, at a number with a billion digits, there is another incredible fraction for π, with a cliff higher than all others. **No computer can rule that out.**

::: theorem Fractions and hills (Alekseyev 2011, Meiburg 2022)
If the exponent of {a:$π$} is smaller than 2.5, then {g:the Flint Hills sum} has a limit. If it is larger than 2.5, it has none.
:::

::: precise
Convergence of $Σ 1/(n^3 sin^2 n)$ implies $μ(π) ≤ 5/2$ (Alekseyev), and $μ(π) < 5/2$ implies convergence (Meiburg). The partial sum up to one million is about 30.3145.
:::

::: quiz
Why is there a cliff at 355?
- [x] 355 is almost exactly 113 times π
- [ ] 355 is a large number
> So the sine of 355 is almost zero, and one divided by it is huge.

Why is a computer no help?
- [x] A cliff could come arbitrarily late
- [ ] The sine is hard to calculate
> However far you add, infinitely many pieces are still to come.
:::

::: recap
The Flint Hills sum has cliffs where a fraction comes very close to π. Whether it has a limit depends on the irrationality exponent of π.
:::
