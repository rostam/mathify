---
title: A square is no larger than a line
part: 2
blurb: The discovery about which Cantor wrote: I see it, but I do not believe it.
---
Surely a {g:square} must have more points than one of its sides? Cantor thought so too, and for three years he looked for a proof. In 1877 he found the opposite.

::: demo cx-weave
Choose a point in the square. Its two numbers are woven into one.
:::

A point in a square has two numbers: how far across and how far up. Now weave their digits together like a zip: one from the first, one from the second, and so on.

For example, 0.27 and 0.31 become 0.2371.

From the woven number you can get the two old ones back. So each {g:point of the square} belongs to {a:one number} on the line, and different points belong to different numbers. Hence the square is no larger than the line.

Cantor wrote to his friend Richard Dedekind: "Je le vois, mais je ne le crois pas!" That means: "I see it, but I do not believe it!" He asked him to check the proof. Dedekind found it correct, and added an important remark: such a pairing must tear neighbouring points apart. Dimension is not lost. It just has nothing to do with size.

::: theorem Cantor’s theorem on dimension (1877)
A {g:line}, a {g:square}, a {g:cube} and all of {g:space} have {a:the same number of points}: {a:$c$}.
:::

So we have found only two sizes up to now. Everything was either a list or as large as the line. You begin to see why Cantor thought that there is nothing in between.

::: precise
$|ℝ^n| = |ℝ| = c$, and even $|ℝ^ℕ| = c$. Interleaving is an injection from $[0, 1)^2$ to $[0, 1)$ once a standard expansion is fixed; with Cantor–Schröder–Bernstein (lesson 10) this gives a bijection. By Brouwer’s theorem no such bijection is continuous in both directions.
:::

::: quiz
Which number do you get by weaving 0.55 and 0.12?
- [x] 0.5152
- [ ] 0.67
> Take turns: 5, 1, 5, 2.

What did Dedekind point out?
- [ ] That the proof is wrong
- [x] That such a pairing tears neighbouring points apart
> A pairing that keeps neighbours together in both directions exists only between shapes of the same dimension.
:::

::: recap
Weaving digits turns two numbers into one. So line, square and space have equally many points.
:::
