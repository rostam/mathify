---
title: Order is unavoidable
part: 23
blurb: Ramsey's Theorem.
---
What about four who all know each other, or five? In 1930 the young English mathematician Frank Ramsey showed: **if the party is only large enough, every size turns up.**

::: demo px-ramsey
Choose the sizes. How many guests are needed?
:::

For {g:four friends or four strangers} you need {a:18} guests. For five and five nobody knows the exact number. It lies {a:between 43 and 46}.

That sounds close. But for 43 guests there are more possible parties than atoms in the universe, by far. Paul Erdős put it like this: if aliens threatened us and demanded the number for five, we should set all computers to work. If they demanded it for six, we should rather try to destroy the aliens.

::: theorem Ramsey's Theorem (1930)
For all sizes {g:$s$ and $t$} there is {a:a number of guests} from which on there are always $s$ who all know each other or $t$ who are all strangers.
:::

::: precise
Erdős and Szekeres showed in 1935 that $r(s, t) ≤ r(s − 1, t) + r(s, t − 1)$. The argument is that of Ada: look at one dot and at the larger of its two groups. So $r(s, t)$ is at most a binomial coefficient, $s + t − 2$ over $s − 1$.
:::

::: quiz
How many guests are needed for four and four?
- [x] 18
- [ ] 8
> With 17 it can still be avoided, as you will see in lesson 4.

What is known about five and five?
- [x] Only that the number lies between 43 and 46
- [ ] It is exactly 25
> Far too many parties would have to be checked.
:::

::: recap
Every large enough party contains a large group of friends or of strangers. The exact numbers are known only in small cases.
:::
