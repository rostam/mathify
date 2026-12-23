---
title: A fixed factor
part: 11
blurb: What was announced in 2026.
---
On 24 November 2026 OpenAI published a paper with only one main result, the conjecture of 1960.

::: theorem The sunflower conjecture (announced in 2026)
For every number of petals there is a fixed number {a:$C$}: more than {a:$C^k$} {g:sets with $k$ elements} always contain a sunflower with that many petals.
:::

## One column decides

Write each club as a row, one below the other. The proof looks at three rows, column by column. A column is **good** if all its entries are the same or all are different. In a family without sunflowers any three different rows have at least one {g:bad column}, where exactly two entries agree.

::: demo px-columns
Take three rows at random. Can you find three without a bad column?
:::

This family also shows that the limit must really grow. With two choices in each column there are $2^k$ rows, and never a sunflower.

Now comes the surprise. The paper uses the same tool as the one for [multiplying tables](@3.5): **the price of information, measured as distance**. Testing a column costs something. If there were too many rows without a sunflower, all the tests together would have to cost more than they really do. So there cannot be too many.

## Has it been checked?

The conjecture has been checked by computer in Lean, for every number of petals. The exact size of the number $C$ in the paper is not part of the check. Gil Kalai, who has worked on the problem for years, has described the result on his blog as the solution of the conjecture. A full account of the proof by an outside expert was not to be found by 23 December 2026.

One mathematician has criticised that the paper does not mention related work by David Bryant and Paul Tupper. Bryant writes that the link to this kind of calculation was new, but that the two of them were close to it. Their earlier work does not give the result.

## What is still open

- How large is the best number $C$? For three petals it is at least 3.16, the square root of 10.
- Is the number $C$ about as large as the number of petals? That is what Erdős and Rado first suggested.

::: quiz
What is new about the result?
- [x] The factor for each additional member is fixed
- [ ] There are no families without sunflowers
> Such families exist, but they are not larger than $C^k$.

When is a column good?
- [x] If all entries agree or all are different
- [ ] If two entries agree
> Exactly two equal entries spoil the flower.
:::

::: recap
According to a paper from 2026, a fixed factor for each member is enough. The proof measures the price of tests as distance, just as for multiplying tables.
:::
