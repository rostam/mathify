---
title: Counting curves through points
part: 7
blurb: A question stuck for a century, answered with help from physics.
---
Through 2 points there is exactly 1 straight line. You have known that since childhood. What about curves of higher degree?

::: demo five
Drag any of the five points.
:::

Through 5 points in general position there is exactly 1 conic. The pattern goes on, as long as we ask about {g:rational} curves, the ones drawn by turning a dial (lesson 16). Such a curve of degree $d$ has $3d - 1$ kinds of freedom, so we should prescribe $3d - 1$ points.

- Degree 1, 2 points: **1** curve
- Degree 2, 5 points: **1** curve
- Degree 3, 8 points: **12** curves
- Degree 4, 11 points: **620** curves

The 12 and the 620 were known in the 1800s. Then progress nearly stopped. Each new degree was a huge labour.

## Physics knocks on the door

Around 1990, physicists studying string theory needed just such counts. In their theory, the ways that strings join must satisfy a consistency rule: *it does not matter in which order you combine them*. It is like $(a + b) + c = a + (b + c)$.

Maxim Kontsevich saw that this simple rule about order forces a relation between the counts, strong enough to determine all of them.

::: theorem Kontsevich’s Formula (1994)
The number of {g:rational curves} of degree $d$ through $3d - 1$ points in general position can be computed from the {a:numbers for smaller degrees}. Starting from "one line through two points", you get every answer.
:::

The next ones are 87,304 for degree 5 and 26,312,976 for degree 6. Every one of them follows from the single fact you learned as a child.

## The idea of the proof

Collect all rational curves with some marked points into a moduli space (lesson 29). At its edge, a curve breaks into two curves of smaller degree. The same count can be done by going to two different parts of the edge. Both must give the same number. Write that down as an equation and you have the formula.

Kontsevich received the Fields Medal in 1998, partly for this work.

::: precise
$N_d$ is the sum over $a + b = d$ with $a, b ≥ 1$ of $N_a N_b a^2b(b C(3d - 4, 3a - 2) - a C(3d - 4, 3a - 1))$, where $C(n, k)$ is the binomial coefficient. It expresses the associativity of the quantum cohomology of the plane.
:::

::: quiz
How many points should you prescribe for rational curves of degree 5?
- [ ] 5
- [x] 14
- [ ] 15
> 3 × 5 − 1 = 14. Then there are 87,304 curves.

What was the starting information for the whole list?
- [x] One line passes through two points
- [ ] A computer search
> The formula builds every larger degree from the smaller ones.
:::

::: recap
A consistency rule from physics determines how many rational curves pass through given points, in every degree.
:::
