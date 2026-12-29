---
title: A sum of squares
part: 3
blurb: One equation, proved twice in quite different worlds.
---
Write down all the shapes with 4 boxes, and for each the number of its fillings: 1, 3, 2, 3, 1. Square them and add up: 1 + 9 + 4 + 9 + 1 = 24. That is $4! = 4 · 3 · 2 · 1$.

::: demo ac-squares
Change the number of boxes. Does it always work?
:::

::: theorem The Sum of Squares
For every $n$, the {a:squares of the numbers of fillings} of all {g:shapes with $n$ boxes} add up to {a:$n!$}.
:::

**The first proof** you know already. An order of $n$ cards corresponds to a pair of tableaux of the same shape (lesson 13). If a shape has $f$ tableaux, then there are $f · f$ pairs. All pairs together are all orders, and there are $n!$ of those.

**The second proof** comes from symmetry. Let the group of permutations act on *itself*, by multiplying. This gives a world with $n!$ dimensions, one for each permutation. It splits into building blocks. A general theorem on groups says: every building block appears exactly {a:as often as it has dimensions}. A block with $f$ dimensions, occurring $f$ times, takes up $f²$ dimensions. All together there are $n!$.

One and the same equation! In the first proof you push cards around. In the second you take a space apart. This double view is the heart of algebraic combinatorics. A picture proof says what is *going on*. An algebra proof says what it *belongs to*, and shows that something similar is true for every finite group, though there may be no card game there.

::: precise
$∑ (f^λ)^2 = n!$, either by RSK or by the decomposition of the group algebra $ℂ[S_n] = ⊕ End(S^λ)$. For any finite group $G$, $∑ (dim V)^2 = |G|$ over the irreducible representations.
:::

::: quiz
For $n = 3$ the numbers of fillings are 1, 2 and 1. What is the sum of the squares?
- [x] 6
- [ ] 4
> 1 + 4 + 1 = 6 = 3 · 2 · 1.

Why does the square appear in the card game?
- [x] Because the cards give *two* tableaux of the same shape
- [ ] Because the shapes are square
> One holds the values, the other is the diary.
:::

::: recap
The squares of the numbers of fillings add up to $n!$. Cards prove it and so does symmetry, and both proofs describe the same thing.
:::
