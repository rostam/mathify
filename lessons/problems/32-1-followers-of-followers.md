---
title: The second circle
part: 32
blurb: Whom do those follow whom you follow?
---
In a network people {g:follow} each other. Draw an arrow from you to everybody you follow. This is your {g:first circle}. Those people follow others in turn. Whoever you reach in exactly two steps, but not in one, belongs to your {g:second circle}.

Which circle is larger? One would think the second, since everybody in the first circle brings new people along. But they may all follow *the same* people.

There is one rule in this course: {g:nobody follows back}. If you follow Anna, then Anna does not follow you.

::: demo px-follow
Tap people one after the other. Who has a second circle at least as large as the first?
:::

You will always find somebody. In the 1990s the mathematician Paul Seymour suspected that this is no accident.

::: theorem Seymour's conjecture
In {g:every network without following back} there is at least one person whose {a:second circle is at least as large as the first}.
:::

It sounds like a puzzle for a rainy afternoon. But for about thirty years nobody could prove it or find a counterexample.

::: precise
An oriented graph is a directed graph without loops and without pairs of opposite arrows. Let $N^+(v)$ be the set of vertices at distance exactly 1 from $v$ and $N^{++}(v)$ the set at distance exactly 2. The conjecture says that some $v$ has $|N^{++}(v)| ≥ |N^+(v)|$. Dean and Latka recorded it in 1995.
:::

::: quiz
Anna follows Ben and Clara. Both follow only Dora. How large are Anna's circles?
- [x] First 2, second 1
- [ ] First 2, second 2
> Dora counts only once, although two ways lead to her.

Does the conjecture hold for everybody in the network?
- [ ] Yes, for each person
- [x] No, only for at least one
> Many people can have a small second circle. But not all of them.
:::

::: recap
The first circle are those you follow, the second those you reach in exactly two steps. Is there always somebody whose second circle is at least as large?
:::
