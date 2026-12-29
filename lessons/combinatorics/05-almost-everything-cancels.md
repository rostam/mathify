---
title: Almost everything cancels
part: 1
blurb: A strange rule with which you can calculate partitions quickly.
---
How do you find the number of partitions of 100 without writing out 190 million lines? Euler found a rule that looks like magic. To get the next number, look back 1, 2, 5, 7, 12, 15 … places. Add two, take away two, add two and so on.

::: demo ac-pentagon
Blue numbers are added and pink ones taken away.
:::

The distances {a:1, 5, 12, 22 …} are the {a:pentagonal numbers}. You get them by laying dots in growing pentagons. Between them sit 2, 7, 15, 26 … Why should pentagons know anything about partitions?

Look at partitions into *different* pieces. Count those with an even number of pieces as {a:plus} and those with an odd number as {a:minus}. What is left?

::: theorem Euler’s Pentagonal Number Theorem
Among the {g:partitions of $n$ into different pieces}, there are as many with an even number of pieces as with an odd number. The only exceptions are {a:pentagonal numbers}, and there the difference is {a:exactly 1}.
:::

Fabian Franklin found a proof in 1881 that only moves boxes. Draw the partition as a diagram. Take the *bottom row* and lay it as a slanting line along the right edge, or do the reverse: take the slanting line at the edge and put it at the bottom as a new row. One of the two always works, and the number of rows changes by one. So the partitions *cancel* in pairs, one plus against one minus.

Only if the bottom row and the slanting line bump into each other does it fail. And this happens exactly for shapes with a pentagonal number of boxes.

Such a pairing of plus with minus is called a *sign-reversing involution*. It is the sister of the bijection, and it turns up everywhere in this field: most terms destroy each other, and what survives is the answer.

::: precise
$∏ (1 - x^k) = ∑ (-1)^k x^{k(3k-1)/2}$, summed over all integers $k$. Since $∏ (1 - x^k) · ∑ p(n)x^n = 1$, it follows that $p(n) = p(n-1) + p(n-2) - p(n-5) - p(n-7) + …$
:::

::: quiz
What is Franklin’s trick?
- [x] He pairs each even partition with an odd one, so that they cancel
- [ ] He counts all partitions one by one
> Only a few shapes that cannot be moved are left over.

The numbers of partitions of 0 to 5 are 1, 1, 2, 3, 5, 7. What is the next one, by Euler’s rule?
- [x] 7 + 5 − 1 = 11
- [ ] 7 + 5 = 12
> One goes back 1 and 2 places and adds, then 5 places and subtracts.
:::

::: recap
If you count with plus and minus, almost everything cancels. What is left are the pentagonal numbers, and they yield a fast rule for partitions.
:::
