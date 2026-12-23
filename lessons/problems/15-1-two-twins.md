---
title: Two twins
part: 15
blurb: One sign makes the difference.
---
Here is a table with four numbers. Multiply **crosswise** and combine the two products. With a minus you get {a:the determinant}, with a plus {g:the permanent}.

- {a:Determinant:} $a × d − b × c$
- {g:Permanent:} $a × d + b × c$

For larger tables it works the same way. Choose {g:one cell from each row}, so that no two lie in the same column. Multiply the chosen numbers. Do this for all possible choices and add everything up. For the determinant half of the products get a minus sign.

::: demo px-signs
Go through all choices. Both twins use the same products.
:::

So the two are twins. They consist of the same products, and only the signs differ. One would think that they are equally hard to calculate.

::: theorem The number of choices
A table with $n$ rows has {a:$n! = 1 × 2 × … × n$} {g:choices}. For 20 rows these are more than two million times a million times a million.
:::

Nobody can write down so many products. And yet your computer calculates the determinant of a table with 20 rows in an instant. For the permanent it has to toil. **Why?** This course is about that.

::: precise
$det A = Σ sgn(σ) ∏ a_{i,σ(i)}$ and $per A = Σ ∏ a_{i,σ(i)}$, where $σ$ runs through all permutations. The sign is $+1$ or $−1$, depending on whether the permutation is made of an even or odd number of swaps.
:::

::: quiz
What distinguishes the determinant from the permanent?
- [x] Only the signs
- [ ] The permanent uses other products
> The products are the same.

How many choices does a table with 4 rows have?
- [x] 24
- [ ] 16
> 1 × 2 × 3 × 4 = 24.
:::

::: recap
Determinant and permanent add up the same products, one with alternating signs, the other without. The number of products explodes.
:::
