---
title: Splitting a number
part: 1
blurb: Euler’s surprise about odd and different pieces.
---
Four can be split in five ways: 4, 3 + 1, 2 + 2, 2 + 1 + 1 and 1 + 1 + 1 + 1. The order does not matter. Such a split is called a {g:partition}. For 10 there are 42, and for 100 there are already 190,569,292.

Euler asked two harmless questions. In how many ways can a number be split into *odd* pieces only? And in how many ways into pieces that are all *different*?

::: demo ac-euler
Move the slider. How long are the two lists?
:::

::: theorem Euler’s Theorem on Partitions (1748)
Every number has just as many {g:partitions into odd pieces} as {g:partitions into different pieces}. {a:Both counts always agree.}
:::

Why? Here is a pairing. Start with odd pieces. If two pieces are equal, {g:join} them into one. Keep going until no two are equal. So 1 + 1 + 1 + 3 becomes 1 + 2 + 3.

And back: halve every even piece until only odd ones remain. Nothing is lost on the way.

Euler himself did it with generating functions, in one line. He turned the product for different pieces, $(1 + x)(1 + x^2)(1 + x^3)…$, into the product for odd ones, by using $1 + x = (1 - x^2)/(1 - x)$ and cancelling. Pairing and algebra lead to the same place.

## Partitions as pictures

You can draw a partition: one row of boxes for each piece, the longest on top. These {g:Young diagrams} are the heroes of this course. If you tip the picture over so that rows become columns, you get another partition. So you see at once: there are as many partitions with at most three *pieces* as with pieces of *size* at most three.

::: precise
$∏ (1 + x^k) = ∏ (1 - x^{2k})/(1 - x^k) = ∏ 1/(1 - x^{2k-1})$. The bijection is due to Glaisher (1883): a part $m · 2^i$ corresponds to $2^i$ copies of the odd number $m$.
:::

::: quiz
What becomes of 1 + 1 + 1 + 1 + 3 when equal pieces are joined?
- [x] 4 + 3
- [ ] 2 + 2 + 3
> 2 + 2 still has two equal pieces, so they are joined as well.

What happens to a Young diagram when you tip it over?
- [ ] It loses boxes
- [x] Its rows become columns
> The number of boxes stays the same, so it is a partition of the same number.
:::

::: recap
A partition splits a number into pieces. There are as many with odd pieces as with different pieces, and joining equal pieces shows why.
:::
