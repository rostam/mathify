---
title: Rare exceptions
part: 7
blurb: Hunting for hits.
---
Let us collect the exceptions, the cases in which the radical is smaller than $c$. We call them **hits**. The first is $1 + 8 = 9$, with the radical 6.

::: demo px-hits
Raise the limit. Each dot is a hit. The higher it lies, the more extreme it is.
:::

Hits are rare: there are only 31 with $c$ below 1,000. But they never stop. There are infinitely many.

How extreme can they be? We measure this with the **quality**: which power of the radical gives $c$? A quality of 1 means that $c$ is as large as the radical. The highest quality known belongs to $2 + 3^{10} × 109 = 23^5$. It was found by Éric Reyssat, and its quality is 1.63.

In 1985 Joseph Oesterlé and David Masser put forward a bold guess.

::: theorem The abc conjecture (1985)
Take any limit above 1, for example {a:1.01}. Then only {g:finitely many} hits have a quality above it.
:::

So hits may go on for ever, but they become **tame**. In the figure you can see it: the high dots lie on the left, and further to the right the cloud sinks towards 1.

::: precise
For every $ε > 0$ there is a $K_ε$ with $c ≤ K_ε rad(abc)^{1+ε}$ for all coprime positive $a + b = c$. The quality is $log c / log rad(abc)$.
:::

::: quiz
How many hits are there?
- [x] Infinitely many
- [ ] Exactly 31
> 31 is only the number below 1,000.

What does the conjecture say?
- [x] Extreme hits run out
- [ ] There are no hits
> For each limit above 1 only finitely many remain.
:::

::: recap
Hits are cases with a small radical. There are infinitely many, but according to the conjecture only finitely many are clearly extreme.
:::
