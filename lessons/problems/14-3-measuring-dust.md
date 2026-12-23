---
title: Measuring dust
part: 14
blurb: Dimension for thin sets.
---
A line has area zero, and so has a cloud of dust. But they are not equally thin. To compare them, one counts **boxes**.

Put a grid over the set and count the {g:boxes it touches}. Then halve the width of the boxes and count again. By what factor does the number grow?

- For a line: by {a:2}. Dimension 1.
- For a full square: by {a:4}. Dimension 2.
- For something in between: by {a:3}, for example. Then the dimension is a **number with decimals**.

::: demo px-boxes
Choose a set and make the boxes smaller. Watch the factor.
:::

The dust in the figure is a surprise. It consists of nothing but separate points, and yet it has dimension 1, just like a line.

::: theorem Kakeya in the plane (Davies, 1971)
Every {g:flat Kakeya set} has {a:dimension 2}, even if its area is zero.
:::

So a flat Kakeya set is thin, but only by a hair. For counting boxes it is as thick as the whole plane.

In space there are more directions, but also more room to hide. Is the dimension 3 there? And in the fourth dimension 4? That is the **Kakeya conjecture**.

::: precise
Box dimension: if $N(δ)$ boxes of side $δ$ are needed, it is the limit of $log N(δ) / log(1/δ)$. The conjecture is stated for the Hausdorff dimension, a finer notion: every Kakeya set in $R^n$ has Hausdorff dimension $n$.
:::

::: quiz
When the boxes are halved, three times as many are touched. What is the dimension?
- [x] Between 1 and 2
- [ ] Exactly 3
> Factor 2 would be dimension 1, and factor 4 would be dimension 2.

What does the Kakeya conjecture say for space?
- [x] Every Kakeya set there has dimension 3
- [ ] Every Kakeya set there has a volume
> The volume can be zero all the same.
:::

::: recap
Dimension says how the number of touched boxes grows. Flat Kakeya sets have the full dimension 2. The conjecture says the same for every space.
:::
