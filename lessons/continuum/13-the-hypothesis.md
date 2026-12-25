---
title: The continuum hypothesis
part: 3
blurb: On which rung does the line stand?
---
Now we have two ways to get something larger than the whole numbers:

- **From below**, by careful climbing: the next rung {a:$ℵ_1$}.
- **From above**, in one leap: {g:all selections}, that is the line, with size {a:$2^{ℵ_0}$}.

Do both lead to the same place?

::: demo cx-where
Put the line on a rung. How many sizes lie in between?
:::

::: theorem The continuum hypothesis (Cantor, 1878)
The {g:line} stands on the {a:very next rung}: {a:$2^{ℵ_0} = ℵ_1$}. In other words: every {g:infinite set of points} on the line is either {a:a list} or {a:as large as the whole line}.
:::

This is a claim and not a proved theorem, although it stands in a yellow box here. It is so important that it has a short name, **CH**.

What do we know for certain? The line is at least on rung 1, because Cantor’s diagonal shows that it is not on rung 0. That is all that is easy to prove. It could stand on rung 2, on rung 17, or far beyond.

There is also a claim for all infinities at once. The {g:generalized continuum hypothesis}, GCH, says that the leap to all selections *always* leads exactly one rung up: $2^{ℵ_n} = ℵ_{n+1}$.

In 1900 Hilbert opened his list of problems with this question. Cantor was convinced that it was true. More than once he thought he had a proof, and once even the opposite. In lesson 17 we will begin to see why he had no chance.

::: precise
CH: $2^{ℵ_0} = ℵ_1$. Equivalently, for every $A ⊆ ℝ$: $|A| ≤ ℵ_0$ or $|A| = c$ (the equivalence uses the axiom of choice). GCH: $2^{ℵ_α} = ℵ_{α+1}$ for all ordinals $α$.
:::

::: quiz
What would show that CH is false?
- [x] A set of points that is larger than a list and smaller than the line
- [ ] A line without points
> Such a set would have a size in between.

What do we know for certain about the rung of the line?
- [ ] It is rung 1
- [x] It is at least rung 1
> The diagonal excludes rung 0. More does not follow from it.
:::

::: recap
CH says: the line stands directly after the whole numbers on the ladder, at $ℵ_1$.
:::
