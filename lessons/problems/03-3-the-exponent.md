---
title: One number to rule them all
part: 3
blurb: What the exponent tells you.
---
Strassen's method takes about $n^{2.81}$ steps. The number at the top, the **exponent**, says how the work grows when the tables grow. Everything else becomes unimportant in the long run.

::: demo px-exponent
Make the tables larger and compare the amount of work.
:::

The best possible exponent has a name: {a:ω}, the Greek letter omega. It is the number that everybody in this field wants to know.

What can we say about it at once?

- **It is at most 3**, because the school method works.
- **It is at least 2**, because the answer has $n^2$ entries, and you must at least write them down.

::: theorem The limits for omega
The {a:exponent ω} of matrix multiplication lies between {a:2 and 3}. With Strassen, it is below 2.81.
:::

Many experts believed that ω is exactly **2**. That would mean: multiplying two tables is hardly more work than writing down the answer. It would be a perfect ending, and nature often likes those.

One warning. The exponent is about *gigantic* tables. A method with a better exponent can still be useless for tables of normal size, because its first steps are so costly.

::: precise
$ω$ is the infimum of all $s$ such that two $n × n$ matrices can be multiplied with $O(n^s)$ arithmetic operations. It also governs determinants, inverses and systems of linear equations.
:::

::: quiz
Why can the exponent not be below 2?
- [x] The answer already has $n^2$ entries
- [ ] Because computers are too slow
> You have to write each of them down.

A method has a better exponent. Is it faster on your computer?
- [x] Perhaps not, since it may only win for gigantic tables
- [ ] Yes, always
> Such methods are jokingly called galactic.
:::

::: recap
The exponent says how work grows with size. For matrix multiplication it lies between 2 and 3, and many believed it to be 2.
:::
