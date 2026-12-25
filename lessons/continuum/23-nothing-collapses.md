---
title: Why nothing collapses
part: 5
blurb: The small lemma on which the great proof rests.
---
We have to show that the new world contains no pairing that makes $ℵ_2$ smaller. Cohen’s finite pieces have a lucky property that takes care of it.

::: demo cx-fit
Two finite pieces fit together if they never contradict each other. Try several pairs.
:::

Two pieces {g:contradict each other} if one says 0 and the other says 1 in the same cell. Otherwise they {g:fit together}. Now try to collect as many pieces as possible of which *no two* fit together. How far do you get?

::: theorem The Countable Chain Condition
Among {a:uncountably many} {g:finite pieces} there are always {g:two that fit together}. So a collection of pieces that all contradict each other is {a:at most a list}.
:::

Why? Among uncountably many finite sets, uncountably many overlap in exactly the {g:same core} and nowhere else. This is called the {g:delta system lemma}. On this finite core there are only finitely many ways to write zeros and ones. So two pieces must agree there. And outside the core they do not meet at all. So they fit.

What good is that? Suppose the new world had a pairing between the old $ℵ_1$ and the old $ℵ_2$. For each member of the first, the inhabitants of the old world do not know its partner. But different possible partners belong to pieces that contradict each other. So there are only {a:countably many candidates} for each. In this way {a:$ℵ_1$ times $ℵ_0$} candidates would cover all $ℵ_2$ members. But $ℵ_1 · ℵ_0$ is only $ℵ_1$. That is impossible!

So $ℵ_2$ remains $ℵ_2$, and Cohen’s proof is complete.

::: precise
Delta system lemma (Shanin, 1946): every uncountable family of finite sets has an uncountable subfamily with pairwise the same intersection. Hence Cohen forcing satisfies the ccc, and ccc forcing preserves all cardinals and cofinalities.
:::

::: quiz
When do two pieces contradict each other?
- [x] If they say different things about the same cell
- [ ] If they are of different lengths
> If they speak of different cells, they can always be joined.

Why is it important that there are only countably many candidates?
- [x] Then the old $ℵ_1$ cannot reach all of the old $ℵ_2$
- [ ] Then the proof is shorter
> $ℵ_1$ times $ℵ_0$ is only $ℵ_1$.
:::

::: recap
Pieces that contradict each other form at most a list. So no size collapses, and the line really has $ℵ_2$ points.
:::
