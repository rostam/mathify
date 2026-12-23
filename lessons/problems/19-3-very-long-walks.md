---
title: Very long walks
part: 19
blurb: When corners become too many.
---
In 1972 Victor Klee and George Minty built a nasty example: {g:a cube that is slightly dented}. On it Dantzig's walk visits **every single corner** before it reaches the best one.

::: demo px-kleeminty
Follow the walk. How many corners are visited?
:::

A cube in $d$ dimensions has {a:$2^d$} corners. With 50 dimensions that is more than a million billion steps, although the task has only 100 limits.

One can choose the next corner more cleverly. But for nearly every rule somebody has found a nasty example. So people asked a deeper question: is there always a short way **at all**, if one knew it? In 1957 Warren Hirsch had suggested a very small limit. In 2010 Francisco Santos found an exception, in 43 dimensions. But perhaps the way is always moderately short?

::: theorem Long ways (announced in 2026)
There are {g:bodies with flat sides} on which two corners are so far apart that no {a:fixed power} of the number of sides bounds the way.
:::

So on such bodies **no** rule can help. Any walk along the edges is long. That was one of the great questions about bodies with flat sides, and the answer surprised many.

::: precise
The diameter is the largest distance between two vertices, counted in edges. Hirsch: at most $n − d$ for $n$ facets in dimension $d$. The polynomial Hirsch conjecture asked for a polynomial bound in $n$ and is refuted by the paper of 24 November 2026. Kalai and Kleitman had shown in 1992 that the diameter is at most about $n^{log d}$.
:::

::: quiz
What happens on the dented cube?
- [x] The walk visits all corners
- [ ] The walk gets stuck
> It does arrive, but only after an enormous number of steps.

What do the new bodies show?
- [x] Sometimes even the shortest way along the edges is long
- [ ] There is no best corner
> So a better rule for choosing the next corner cannot help there.
:::

::: recap
Dantzig's walk can become extremely long. According to a paper from 2026 there are even bodies on which every way along the edges is long.
:::
