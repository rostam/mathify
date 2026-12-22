---
title: Round, flat and saddle
part: 7
blurb: The plan to sort every shape there is into three kinds.
---
Biologists sort animals. Can we sort all {g:shapes}?

For curves, the genus does it, and the world divides into three.

- **No holes: round**, like a ball. Bulging outwards everywhere.
- **One hole: flat.** A doughnut can be made from a sheet of flat paper, if you may glue without folding.
- **Two or more: saddle-shaped**, like a mountain pass at every point.

You have met this division before. In lesson 22 it decided how many fraction points a curve has. The remarkable thing is that it continues in every dimension.

::: demo kinds
Choose the dimension and the degree of a smooth shape given by one equation.
:::

One comparison decides it: is the {a:degree} smaller than, equal to, or bigger than the {a:dimension plus 2}?

## Shapes come in families

From dimension 2 upwards there is a nuisance. You can take any surface and blow up a point (lesson 15). The result is a new surface, but nothing interesting has been added. So before sorting, undo all needless blow-ups and find the {g:simplest member} of each family.

Italian geometers did this for surfaces around 1900. For dimension 3 it needed new ideas from Shigefumi Mori, who received the Fields Medal in 1990. Surprisingly, the simplest member may have to carry a few mild singular points.

::: theorem Birkar, Cascini, Hacon and McKernan (2010)
Every {g:variety of saddle type}, in any dimension, has a {g:simplest model}. It can be reached in {a:finitely many steps}.
:::

## The plan in general

The plan is called the *minimal model program*. Start with any shape and simplify step by step. It should end in one of two ways: with a simplest model, or with a shape that is built from round pieces arranged in a family.

So the three kinds, round, flat and saddle, would be the building blocks of everything. In dimension 3 this is proved. In higher dimensions a good part is known, and the rest is being worked on today. Caucher Birkar, who came to Britain as a refugee from Iran, received the Fields Medal in 2018 for work in this area.

::: precise
For a smooth hypersurface of degree $d$ in projective space of dimension $n$, the canonical class is $K = (d - n - 1)H$. Negative is Fano, zero is Calabi–Yau, positive is of general type. The 2010 theorem gives minimal models for varieties of general type over the complex numbers and finite generation of the canonical ring.
:::

::: quiz
A smooth surface (dimension 2) has degree 4. Which kind is it?
- [ ] Round
- [x] Flat
- [ ] Saddle
> 2 + 2 = 4, equal to the degree. It is a K3 surface.

Why look for the simplest member first?
- [x] Because blow-ups create endless copies that differ in no important way
- [ ] Because complicated shapes do not exist
> Two surfaces that differ only by blow-ups belong to the same family.
:::

::: recap
Shapes are built from three kinds: round, flat and saddle. Finding the simplest version of each shape is a program still under way.
:::
