---
title: Different distances
part: 24
blurb: The other question.
---
Erdős asked a second question in the same paper. How many **different** distances are there at least? If you throw points at random, all distances differ. But in an orderly arrangement many are equal.

::: demo px-distinct
Choose an arrangement. How many different distances occur?
:::

{g:A row} of n points has only {a:n − 1} different distances. A square grid does a bit better, because the same sums of squares occur again and again. Erdős suspected that no arrangement can do much better than the grid.

For 64 years people pushed the limit up bit by bit. In 2010 Larry Guth and Nets Katz came with a surprise. They turned the question into one about {g:lines in space} and cut the space with curved surfaces.

::: theorem Guth and Katz (2010)
{g:$n$ points in the plane} always have at least about {a:$n / log n$} different distances.
:::

A finer question remained: is there always **a single point** from which one already sees nearly so many different distances?

::: precise
The grid gives about $n / √(log n)$ distances. The lower limit of Guth and Katz is $c n / log n$. The pinned question asks for one point $x$ with many different distances $|x − y|$. The best power before 2026 was about 0.864 (Katz and Tardos).
:::

::: quiz
How many different distances does a row of 10 points have?
- [x] 9
- [ ] 45
> There are 45 pairs, but only the distances 1 to 9.

What did Guth and Katz turn the points into?
- [x] Lines in space
- [ ] Colours
> Each line describes the motions that carry one point to another.
:::

::: recap
Points always have many different distances. Guth and Katz showed almost exactly how many. The question about a single point stayed open.
:::
