---
title: Swapping neighbours
part: 2
blurb: Every shuffle is a braid of small swaps.
---
Five books stand in the wrong order. You may only swap two *neighbours* at a time. How many swaps do you need?

::: demo ac-swaps
Swap neighbours and watch the strands. Can you turn the order around completely, with 10 swaps?
:::

A change of order is called a {g:permutation}. With five things there are $5 · 4 · 3 · 2 · 1 = 120$ of them, which is written {a:5!}. You can carry out two one after the other, and you get a new one. You can undo each one. A collection with such properties is called a *group*, and this one is the {g:symmetric group}. It is the main character of the next lessons.

Look for pairs that stand the wrong way round, with the larger number first. Such a pair is an {a:inversion}. One swap of neighbours changes the number of inversions by exactly one, for only these two change their places relative to each other. So you need at least as many swaps as there are inversions. And as long as anything is wrong, there are two neighbours in the wrong order. So you never need more.

::: theorem The Length of a Permutation
The {g:smallest number of swaps of neighbours} for a permutation is {a:its number of inversions}.
:::

In the picture, strands cross. In a shortest solution no two strands cross twice.

There is more. Whether the number of swaps is {a:even or odd} is fixed for each permutation, whatever detours you take. So each has a {a:sign}, plus or minus. This is why some positions of a sliding puzzle can never be solved.

And if you count permutations by inversions with the dial from lesson 6, you get a beautiful product: $1 · (1 + q) · (1 + q + q^2) …$ For $q = 1$ it is again $n!$

::: precise
The adjacent transpositions $s_i$ generate $S_n$ with $s_i^2 = 1$, $s_is_{i+1}s_i = s_{i+1}s_is_{i+1}$ and $s_is_j = s_js_i$ for $|i - j| > 1$. The length $ℓ(w)$ equals the number of inversions and $∑ q^{ℓ(w)} = [n]_q!$.
:::

::: quiz
How many inversions does the order 3 1 2 have?
- [x] 2
- [ ] 3
> The pairs 3 before 1 and 3 before 2 are wrong. 1 before 2 is right.

You bring books into a certain order, once with 4 swaps of neighbours. Could somebody else need 7?
- [ ] Yes
- [x] No, but 6 are possible
> For one and the same order the number is always even or always odd.
:::

::: recap
A permutation is a change of order. Its number of inversions says exactly how many swaps of neighbours it needs.
:::
