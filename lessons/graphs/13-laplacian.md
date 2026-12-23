---
title: Heat on a network
part: 3
blurb: A second table, made for flowing things.
---
Heat one dot of a network and wait. Warmth flows along the lines, from warm dots to cold ones, and faster where the difference is larger. In the end all dots have the same temperature.

::: demo heat
Let time run. Choose another network and compare.
:::

At each dot, what counts is the *difference* to the neighbours: your own number times your degree, minus the sum of the neighbours' numbers. The table for this rule is the {a:Laplacian}. It has the degrees on its diagonal and $-1$ for each line.

::: theorem What the Laplacian knows
All {a:Laplacian eigenvalues are zero or positive}. The number of zeros is the number of {g:separate pieces} of the network.
:::

So this table can tell whether a network is in one piece, which the first spectrum could not.

## Why it is true

Look at a pattern of numbers on the dots. For each line, square the difference of its two ends, and add everything up. This total measures how *rough* the pattern is. It is never negative. It is zero only if no line sees any difference, that is, if the numbers are constant on each piece.

The Laplacian eigenvalues are the roughness of the pure patterns. Rough patterns die out quickly, and smooth ones linger. The second smallest eigenvalue decides how long it takes until the whole network is evenly warm.

The same rule describes how opinions even out among friends, how water levels settle, and how a computer smooths a picture.

::: precise
$L = D - A$, where $D$ is the diagonal matrix of degrees. For a vector $x$, $x^TLx$ is the sum of $(x_i - x_j)^2$ over the edges.
:::

::: quiz
The Laplacian has the eigenvalue 0 exactly three times. What does the network look like?
- [x] It falls into three separate pieces
- [ ] It has three dots
> Each piece can have its own constant value.

Which patterns fade fastest when heat flows?
- [x] Rough ones, with large differences between neighbours
- [ ] Smooth ones
> Heat flows most where the difference is greatest.
:::

::: recap
The Laplacian compares each dot with its neighbours. Its zeros count the pieces, and its other eigenvalues say how fast things even out.
:::
