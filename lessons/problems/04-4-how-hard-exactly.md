---
title: How hard exactly?
part: 4
blurb: A belief on which hundreds of theorems were built.
---
Perhaps there is no *fast* way. But is there at least something better than trying everything?

Yes. Suppose you set one switch. Then some wishes are granted at once, and others force further switches. Whole branches of the search disappear.

::: demo px-branch
Compare: all positions against the branches that a clever search really visits.
:::

By such tricks the base of the doubling can be pushed down. Instead of $2^n$ the best known methods need about $1.31^n$. That is a big gain, but it is still a wall: every new switch makes the work 31 per cent larger.

In 2001 Russell Impagliazzo, Ramamohan Paturi and Francis Zane wrote down what most people suspected: **the wall cannot be removed.** You can lower the base, but it will always stay above 1.

::: theorem The Exponential Time Hypothesis (2001)
Every method for {g:3-SAT} needs, in the worst case, at least {a:$b^n$} steps for some fixed $b$ larger than 1.
:::

This is a *hypothesis*, a well-founded belief. It is stronger than "there is no fast way". Hundreds of theorems start with the words "If the hypothesis is true, then this task cannot be done any faster."

::: precise
ETH: there is a $δ > 0$ such that 3-SAT with $n$ variables has no algorithm with running time $O(2^{δn})$.
:::

::: quiz
What does a clever search do better?
- [x] It skips whole branches that cannot work
- [ ] It uses more computers
> One impossible wish rules out all positions below it.

What does the hypothesis say?
- [x] The work grows by at least a fixed factor for each switch
- [ ] 3-SAT cannot be solved
> It can always be solved. The question is how long that takes.
:::

::: recap
Clever search lowers the base of the doubling. The hypothesis from 2001 says that it always stays above 1.
:::
