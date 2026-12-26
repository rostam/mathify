---
title: Too many lines
part: 1
blurb: A simple count proves what trying never could.
---
Now we can prove that five dots cannot all be joined. The idea: a planar network must not have too many lines.

::: demo tg-budget
With each new dot the limit grows by three. Compare it with the number of all pairs.
:::

Every region is bordered by at least 3 lines. Each line has 2 sides. So there are at least {a:3 × regions} sides in all, but only {a:2 × lines}. Put this into Euler’s formula, and you get a limit.

::: theorem The line limit
A {g:planar network} with {a:$n$} dots ($n$ at least 3), and at most one line between any two, has {a:at most $3n - 6$ lines}. If it contains {g:no triangle}, it has {a:at most $2n - 4$}.
:::

**Five dots, all joined.** That makes 10 lines. Allowed are 3 × 5 − 6 = 9. *One too many!*

**Three houses, three wells.** Every house is to be joined to every well. That makes 9 lines, and there are no triangles, since houses are not joined to houses. Allowed are 2 × 6 − 4 = 8. *Again one too many!*

These two networks are called {g:$K_5$} and {g:$K_{3,3}$}. They will accompany us through the entire course. And one more thing follows: since there are so few lines, there must always be a dot with {a:at most five} neighbours. This will help us colour maps.

::: precise
From $2E ≥ 3F$ and $V - E + F = 2$ it follows that $E ≤ 3V - 6$. Bipartite: $2E ≥ 4F$, so $E ≤ 2V - 4$. The average degree of a planar graph is $2E/V < 6$, so there is a vertex of degree at most 5.
:::

::: quiz
How many lines can a planar network with 10 dots have at most?
- [x] 24
- [ ] 45
> 3 × 10 − 6 = 24. Between ten dots there are 45 pairs.

Why does the network of houses and wells have a lower limit?
- [ ] It has more dots
- [x] It has no triangles, so every region needs at least four sides
> Larger regions use up more lines.
:::

::: recap
A planar network has at most $3n - 6$ lines. $K_5$ and $K_{3,3}$ have one too many, so they are not planar.
:::
