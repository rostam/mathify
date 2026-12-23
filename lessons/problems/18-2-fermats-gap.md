---
title: Fermat's gap
part: 18
blurb: With cubes it never works.
---
Now take cubes. Can two {g:cubes} be rebuilt into one larger cube, with no block left over?

::: demo px-blocks
Choose two cubes. How many blocks are missing or left over?
:::

It is maddening. With 6 and 8 you get 216 + 512 = 728, and 9 × 9 × 9 is {a:729}. A single block is missing! But it never fits exactly.

Around 1637 Pierre de Fermat wrote in the margin of a book that it is impossible for cubes, for fourth powers and for **all higher powers**. He had a truly marvellous proof, he said, but the margin was too narrow for it. Nobody ever found the proof. For more than 350 years the best people in the world tried in vain.

::: theorem Fermat's Last Theorem (Wiles, 1995)
For {a:$n ≥ 3$} the sum of two {g:$n$-th powers} is never an $n$-th power.
:::

Andrew Wiles worked on it for seven years, mostly in secret. When a gap was found in his first proof, he and Richard Taylor closed it. The proof goes through [points on curves](@8.1).

::: precise
For $n ≥ 3$ there are no positive integers with $a^n + b^n = c^n$. Euler treated $n = 3$, Fermat himself $n = 4$. Wiles proved that enough elliptic curves are modular, using an earlier result of Ribet.
:::

::: quiz
What is almost true about 6, 8 and 9?
- [x] Their cubes miss the equation by 1
- [ ] Their cubes fit exactly
> 216 + 512 = 728, and 729 would be needed.

Who proved Fermat's Last Theorem?
- [x] Andrew Wiles
- [ ] Pierre de Fermat
> Fermat only left a remark in the margin.
:::

::: recap
Two cubes never form a cube, and the same is true for all higher powers. That is Fermat's Last Theorem, proved by Andrew Wiles.
:::
