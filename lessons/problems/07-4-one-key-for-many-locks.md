---
title: One key for many locks
part: 7
blurb: What would follow from abc.
---
Why did so many people want abc to be true? Because it opens many doors at once.

Take **Fermat's Last Theorem**: $x^n + y^n = z^n$ has no solution in positive whole numbers if $n$ is at least 3. Andrew Wiles proved it in 1994, with hundreds of pages. Now look at it through abc.

Here $c = z^n$. The primes of $x^n$ are only those of $x$. So the radical is at most $x × y × z$, which is less than $z^3$. But $c = z^n$ is much larger if $n$ is large. That would be a very extreme hit. And those run out!

::: demo px-powers
Raise the power. How close can the two sides get?
:::

::: theorem abc and Fermat
If abc holds in the simple form {a:$c < rad(abc)^2$}, then {g:Fermat's equation} has no solution for {a:$n ≥ 6$}.
:::

In the same way abc deals with other old questions. For example, 8 and 9 are the only powers that are neighbours. And between powers such as squares and cubes there must be ever larger gaps.

::: precise
From $z^n < rad(xyz)^2 ≤ (xyz)^2 < z^6$ we get $n < 6$. Whether $c < rad(abc)^2$ always holds is still open. The conjecture itself has an unknown constant, which gives the result for all large $n$.
:::

::: quiz
Why is the radical of a power small?
- [x] $x^n$ has the same primes as $x$
- [ ] Powers are small
> Repetition does not count in the radical.

What makes abc so valuable?
- [x] It answers many questions in one go
- [ ] It makes adding easier
> A solution of Fermat's equation would be an impossible hit.
:::

::: recap
Powers have small radicals. So equations between powers would be extreme hits, and abc forbids them.
:::
