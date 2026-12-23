---
title: Seven colours are enough
part: 1
blurb: A honeycomb solves the other half.
---
So far we have shown that few colours fail. Now the other direction: a colouring that really works.

Cover the plane with a {g:honeycomb}. Give each cell one of seven colours, so that each cell and its six neighbours are all different. This pattern repeats without end.

::: demo px-hexes
Change the size of the cells. When are both conditions true?
:::

Two things must hold.

- **Inside a cell**, no two points may be 1 apart. So a cell must be less than 1 across.
- **Between two cells of the same colour**, no two points may be 1 apart. So the gap between them must be more than 1.

If the cells are too large, the first condition fails. If they are too small, the second fails. In between there is a window in which both are true.

::: theorem Seven colours suffice (Isbell, 1950)
There is a colouring of {g:the plane} with {a:7 colours} in which two points at distance 1 always differ.
:::

Together with the spindle, this said in 1950: the answer is **4, 5, 6 or 7**. It then stayed that way for 68 years.

::: precise
For a regular hexagon with side $s$ the diameter is $2s$, and cells of the same colour are $√7 s$ apart. So every $s$ with $1/√7 < s < 1/2$ works.
:::

::: quiz
What goes wrong if the cells are too large?
- [x] Two points of the same cell can be 1 apart
- [ ] There are not enough colours
> Then one cell has two points of the same colour at distance 1.

What did people know after 1950?
- [x] The answer lies between 4 and 7
- [ ] The answer is 7
> A pattern with seven works. Nobody could say whether fewer would do.
:::

::: recap
A honeycomb with seven colours works, if the cells have the right size. So the answer is at most seven.
:::
