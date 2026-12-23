---
title: Surfaces with holes
part: 1
blurb: The characters of the story: ball, ring, pretzel and beyond.
---
Think of the *skin* of a thing, not its inside. The skin of a ball. The skin of a ring-shaped cake, called a {g:torus}. The skin of a pretzel with two holes. These are {g:surfaces}, and in this course they never have an edge unless we cut them.

The number of holes is called the {a:genus}, written $g$.

::: demo holes
Add holes. Watch which geometry the surface wants to have.
:::

::: theorem The Classification of Surfaces
Every {g:closed surface with two sides} can be bent and stretched into {a:exactly one} from the list: no hole, one hole, two holes, and so on. The {a:genus} is all that counts.
:::

## Shape is something else

If you may stretch a surface like rubber, only the genus matters. But now measure lengths on it. One ring may be fat and another thin. They have the same genus, but not the same {g:shape}. This course is about shape.

## Each surface has a favourite geometry

A ball is round everywhere. A torus can be made perfectly flat: glue the opposite sides of a square sheet, as in old computer games in which you leave on the right and come back on the left.

From two holes on, neither works. These surfaces want to be curved like a {g:saddle}, in the same way at every point. That is the world of Mirzakhani, and the next lesson enters it.

::: precise
The uniformization theorem: every surface of genus $g ≥ 2$ with a given complex structure carries a unique metric of constant curvature $-1$ compatible with it. By Gauss–Bonnet its area is $2π(2g - 2) = 4π(g - 1)$.
:::

::: quiz
What is the genus of a coffee cup with one handle?
- [ ] 0
- [x] 1
> The handle makes one hole. The hollow for the coffee is only a dent.

Which surfaces want saddle geometry?
- [x] Those with two or more holes
- [ ] Those with no hole
> The ball is round and the torus can be flat. All others are saddle-shaped.
:::

::: recap
Surfaces are sorted by their number of holes. From two holes on, their natural geometry is that of a saddle.
:::
