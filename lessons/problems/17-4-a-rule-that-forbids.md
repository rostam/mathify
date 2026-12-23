---
title: A rule that forbids repetition
part: 17
blurb: Digits as a trap.
---
How can a rule forbid every repetition? Here is a simple example. Write the numbers 1, 2, 3, … in the {a:system with base 3}, which has only the digits 0, 1 and 2. Then note for each number its **last digit that is not zero**.

::: demo px-digits
Slide the copy. Does it ever fit everywhere?
:::

The row begins 1, 2, 1, 1, 2, 2, 1, 2, 1. Most positions are simple: in between there is always 1, 2, then 1, 2. Only the numbers divisible by 3 are different. And now comes the trick. If you look **only at every third position**, you see {g:the same row again}.

Suppose the row repeated after $M$ steps. Because of the 1, 2 in between, $M$ must be divisible by 3. So the row of every third position repeats after $M ÷ 3$ steps. But that is the same row! So $M ÷ 3$ must be divisible by 3 as well, and so on for ever. **No number can be divided by 3 without end.**

::: theorem A row without repetition
The {g:last digits that are not zero} never {a:repeat with a fixed step}.
:::

In 2022 Rachel Greenfeld and Terence Tao built such a trap into tiles. They invented an infinite Sudoku: the rules can be satisfied, but never by a repeating pattern. Then they translated the Sudoku into **one single tile**. The price was a space with a gigantic number of dimensions.

::: precise
Let $f(n)$ be the last non-zero digit of $n$ in base $p$. Then $f(pn) = f(n)$, and $f(n) = n$ modulo $p$ if $p$ does not divide $n$. The published proof of Greenfeld and Tao appeared in 2024 in the Annals of Mathematics.
:::

::: quiz
What do you see at every third position?
- [x] The whole row once more
- [ ] Only zeros
> Multiplying by 3 just adds a zero at the end, and zeros do not count.

Why is there no repetition?
- [x] The step would have to be divisible by 3 again and again
- [ ] The row is random
> It follows an exact rule. That is precisely why one can prove it.
:::

::: recap
A row that contains itself on a larger scale cannot repeat. With such a trap Greenfeld and Tao built tiles for spaces of very high dimension.
:::
