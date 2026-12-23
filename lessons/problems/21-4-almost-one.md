---
title: Almost one
part: 21
blurb: Why some fractions are stubborn.
---
How close to 1 can you get with few pieces, without reaching it? Start with 1/2. Then add the largest piece that still leaves a gap: 1/3. Then 1/7. Then 1/43.

::: demo px-closer
Add pieces. How large is the gap that remains?
:::

The gaps are {a:1/2, 1/6, 1/42, 1/1806}. Each is about the **square** of the one before. So the denominators explode: with five pieces the gap is already smaller than one in three million.

::: theorem Nobody gets closer (Curtiss, 1922)
With {a:$k$ different unit fractions} whose sum is below 1, {g:1/2 + 1/3 + 1/7 + 1/43 + …} comes closest to 1.
:::

Now turn this round. The fraction {g:$(b−1)/b$} is close to 1, for its gap is only 1/b. If b is huge, few pieces cannot do it: with k pieces the gap cannot be that small. So this fraction **must** need more and more pieces when b grows.

But slowly! With 10 pieces one could already reach gaps with hundreds of zeros. This very slow growth is called the {a:double logarithm}: take the number of digits, and then of that the number of digits.

::: precise
Sylvester's sequence is $s_1 = 2$ and $s_{k+1} = s_k(s_k − 1) + 1$. The first $k$ terms give $1 − 1/(s_{k+1} − 1)$. Since $s_k$ grows doubly exponentially, $N(b) ≥ c log log b$.
:::

::: quiz
What gap remains after 1/2 + 1/3 + 1/7?
- [x] 1/42
- [ ] 1/12
> The sum is 41/42.

Why does 999/1000 need several pieces?
- [x] With few pieces you cannot come that close to 1
- [ ] Because 1000 is an even number
> With three pieces the gap is at least 1/42.
:::

::: recap
With few unit fractions you cannot come arbitrarily close to 1. So some fractions need more and more pieces, though the number grows very slowly.
:::
