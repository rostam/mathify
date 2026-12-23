---
title: Three houses, three wells
part: 16
blurb: One crossing is unavoidable.
---
An old puzzle: three houses are to be joined to water, gas and electricity. **No two pipes may cross.** Try it.

::: demo px-wells
Drag the dots. How few crossings can you reach?
:::

You get down to one, and never to zero. That can be proved with a counting trick by Leonhard Euler. Imagine a drawing without crossings. It divides the sheet into {g:regions}. For every such drawing in one piece:

- **dots − lines + regions = 2.** The region outside counts too.

Here there are 6 dots and 9 lines, so there would have to be 5 regions. But the border of each region goes from house to well to house to well, so it has at least 4 lines. Five regions need 20 sides of lines. Nine lines have only {a:18} sides. **That does not work.**

::: theorem Euler's Formula (1758)
In every {g:drawing without crossings} that hangs together, {a:dots − lines + regions = 2}.
:::

The same trick shows that five dots, each joined to all others, cannot be drawn without a crossing. These two little networks are the only reasons why a network needs crossings. You find them again in [the course on hidden cliques](@13.2).

::: precise
A simple planar graph with $n ≥ 3$ vertices has at most $3n − 6$ edges, and at most $2n − 4$ if it has no triangle. $K_{3,3}$ has $9 > 8$ edges and $K_5$ has $10 > 9$.
:::

::: quiz
How many crossings are needed for three houses and three wells?
- [x] One
- [ ] None
> The count of regions shows that zero is impossible.

Why has every region at least four sides here?
- [x] Its border goes back and forth between houses and wells
- [ ] There are four houses
> Lines run only between a house and a well. So a border with three lines is impossible.
:::

::: recap
Three houses and three wells always give a crossing. Euler's formula for dots, lines and regions proves it.
:::
