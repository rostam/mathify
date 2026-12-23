---
title: The sudden change
part: 27
blurb: A threshold.
---
Let us measure it. For each chance we let the computer build many grids and count in how many the water gets through.

::: demo px-sudden
Choose the size of the grid. What happens to the curve when the grid grows?
:::

The larger the grid, the {a:steeper} the curve. For an infinite grid it would be a step: below {a:a certain value} never, above it always. This value is called the {a:threshold}.

::: theorem The threshold (Broadbent and Hammersley, 1957)
On an infinite grid in the plane or in space there is {a:a threshold strictly between 0 and 1}. Below it all {g:connected pieces} are finite. Above it there is one {g:of infinite size}.
:::

Why not at 0? With a very small chance every path soon ends. There are many paths of length n, but each is open so rarely that together they do not count. Why not at 1? Then the closed cells are so rare that they cannot form a ring round you.

For cells in the plane the threshold is about {a:0.5927}. Nobody knows a formula for it.

::: precise
$p_c$ is the infimum of all $p$ for which an infinite cluster exists with positive probability. By Kolmogorov's zero-one law this probability is always 0 or 1. If the number of paths of length $n$ is at most $3^n$ times a constant, then $p_c ≥ 1/3$.
:::

::: quiz
What does the threshold separate?
- [x] Only finite pieces from an infinite piece
- [ ] Warm from cold
> With water and ice it is similar, though, with a temperature.

What happens to the curve in large grids?
- [x] It becomes steeper
- [ ] It becomes flatter
> For an infinite grid it becomes a step.
:::

::: recap
On an infinite grid there is a sharp threshold. Below it everything is finite, above it there is an infinite piece.
:::
