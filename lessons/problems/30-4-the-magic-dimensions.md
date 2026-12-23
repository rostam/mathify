---
title: The magic dimensions
part: 30
blurb: 8 and 24.
---
In how many dimensions is the densest packing of balls known? For a long time only in three: 1, 2 and 3. Then in 2016 came a sensation. Maryna Viazovska found the answer in {a:dimension 8}, on 23 pages. A week later she and four others had {a:dimension 24} too.

::: demo px-packs
Choose the dimension. How much of space do the best known balls fill?
:::

In these two dimensions there are especially beautiful grids, called {g:$E_8$ and the Leech lattice}. In dimension 24 every ball touches 196,560 others.

::: theorem Viazovska's Theorem (2016)
In {a:dimension 8} no packing of {g:equal balls} is denser than the grid $E_8$. It fills about 25 percent of space.
:::

How does one prove this? With {a:a helper function}. One looks for a single curve with special properties, a kind of certificate. If you have it, the theorem follows in a few lines. Cohn and Noam Elkies knew this as early as 2003. They could even see by computer that the curve must exist. **But nobody could write it down.** Viazovska found it by using functions from number theory.

In 2022 she received the Fields Medal, as the second woman after [Maryam Mirzakhani](mirzakhani.html).

::: precise
One needs a radial function $f$ with $f ≤ 0$ outside a certain radius, a nonnegative Fourier transform, and $f(0)$ equal to its transform at 0. In 2019 the five authors showed that $E_8$ and the Leech lattice are also universally optimal.
:::

::: quiz
What is a helper function?
- [x] A certificate from which the theorem follows quickly
- [ ] A program that tries all packings
> The hard part is finding it.

In which dimensions did it work first?
- [x] 8 and 24
- [ ] 4 and 5
> There the grids are especially symmetric.
:::

::: recap
In dimensions 8 and 24 the best packing was found with a helper function. The same means should also work in the plane, but there the function was missing.
:::
