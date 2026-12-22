---
title: The shape of data
part: 5
blurb: Homology meets the real world, one growing disc at a time.
---
A cloud of dots on paper has no holes. It is only dots. But your eye may see a ring at once. Can we teach that to a {a:computer}?

Put a small disc round each dot and let all the discs grow together.

::: demo persist
Grow the discs. The bars below show how many loops there are at each size.
:::

At first there are only separate dots. Then discs touch and form {g:rings}. At last they fill everything. At each moment we have a real {g:shape}, and we can compute its {a:homology}.

Which size is the right one? There is no right one, and that is the key idea. Look at *all* sizes, and note when each hole is born and when it dies. A hole that {a:persists} for a long time is a feature of the data. One that vanishes at once is noise.

::: theorem The Stability Theorem (2005)
If you {g:move the data points} a little, the births and deaths of all holes {a:move only a little} as well.
:::

This was proved by David Cohen-Steiner, Herbert Edelsbrunner and John Harer. It is why the method can be trusted: small errors in measurement cannot create a false feature that lasts.

## Discs can be replaced by a list

::: theorem The Nerve Theorem
A union of {g:discs} has the same homotopy type as a simple list: {a:which groups of discs overlap}.
:::

So a computer never has to handle curved shapes. It only needs to know which dots are near each other. That gives points, edges and triangles, and lessons 13 to 15 do the rest. It works just as well when each data point has a hundred numbers in place of two.

## Where it has been used

- In 2011 a group of breast cancers with excellent survival was found by studying the shape of patient data.
- The activity of brain cells that track an animal's position was shown in 2022 to form a doughnut.
- It is used to describe porous materials, the spread of galaxies, and proteins.

A subject once thought to be the purest of the pure has become a tool for reading measurements.

::: precise
A filtration of complexes gives a module over $K[t]$. For a field $K$ it splits into intervals, the barcode. The bottleneck distance between barcodes is at most the largest change of the filtering function.
:::

::: quiz
A loop appears at size 1.0 and disappears at size 1.05. What is it most likely?
- [x] Noise
- [ ] An important feature
> It hardly persists. Long bars are the ones to trust.

Why do we not simply choose the best size?
- [ ] It would take too long
- [x] Different features show up at different sizes
> A small ring may be filled in before a big one has even formed.
:::

::: recap
Let data points grow into discs and follow the holes. Those that last show the true shape of the data.
:::
