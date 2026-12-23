---
title: One step apart
part: 1
blurb: A question a child can ask, open since 1950.
---
Take a huge sheet of paper and some paint. Give every point of the sheet a colour. There is just one rule: **two points that are exactly 1 step apart must have different colours**. How many colours do you need?

That is the whole problem. It is called the **Hadwiger–Nelson problem**, and Edward Nelson, a student at the time, asked it in 1950.

Think of a stick of length 1. Wherever you lay it down, and however you turn it, its two ends must land on different colours. The points in between do not matter.

::: demo px-stick
Turn the stick. Then see how often a pattern fails when the stick is thrown at random.
:::

Stripes fail. So does a chessboard with four colours, although it fails less often. The pattern of {g:hexagons} with seven colours never fails, and lesson 3 shows why.

## Why is this hard?

There are infinitely many points, and the colouring does not have to be a tidy pattern. It may be as wild as you like, a cloud of dust in which every point has its own idea. To show that five colours are *not* enough, you must rule out **all** of these clouds at once.

::: theorem The question
What is the smallest number of {a:colours} for {g:the plane} such that two points at distance 1 always differ? This number is called the **chromatic number of the plane**.
:::

::: precise
$χ(ℝ^2)$ is the least $k$ for which there is a map $c$ from the plane to $k$ colours with $c(x) ≠ c(y)$ whenever $|x - y| = 1$. No regularity of the colour classes is assumed.
:::

::: quiz
Two points are half a step apart. May they have the same colour?
- [x] Yes
- [ ] No
> The rule only speaks about distance exactly 1.

What does it take to show that five colours are not enough?
- [x] An argument against every possible colouring
- [ ] One five-colouring that fails
> One bad pattern proves nothing. Another one might work.
:::

::: recap
Colour the plane so that points exactly 1 apart differ. The question is how few colours are enough, however wild the colouring.
:::
