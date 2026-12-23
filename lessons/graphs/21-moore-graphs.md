---
title: As tight as can be
part: 4
blurb: The hunt for a network that may or may not exist.
---
You want to build a network with as many dots as possible. Each dot may have only $d$ lines, and any dot must be reachable from any other in *two* steps at most. How many dots can you have?

Count from one dot. It has $d$ neighbours. Each of those has at most $d - 1$ others. That makes at most $1 + d + d(d - 1) = d^2 + 1$.

::: demo moore
Choose the number of lines per dot. Can the limit be reached?
:::

A network that reaches the limit wastes nothing. It is called a {g:Moore graph}. For $d = 2$ it is the pentagon. For $d = 3$ it is the Petersen graph.

::: theorem The Hoffman–Singleton Theorem (1960)
A {g:Moore graph} of this kind can only exist for {a:$d = 2, 3, 7$ and perhaps 57}.
:::

What a strange list! It comes straight from the eigenvalues. As in the last lesson, one calculates how often each eigenvalue occurs, and the results must be whole numbers. This works only if $4d - 3$ is the square of a whole number that divides 15. The divisors of 15 are 1, 3, 5 and 15. The last three give 3, 7 and 57. The case 2 is an exception and works separately.

## The missing one

For $d = 7$ Alan Hoffman and Robert Singleton found the network, with 50 dots. For $d = 57$ it would have 3250 dots, and more than 90,000 lines. Does it exist? Nobody knows. It would be much less symmetric than its little sisters. Graham Higman showed that its dots cannot all look alike.

It is one of the best examples of how algebra can set the scene, and then leave us in suspense.

::: precise
$A^2 + A - (d - 1)I = J$. Apart from $d$, the eigenvalues are $(-1 ± √(4d - 3))/2$. If $4d - 3 = s^2$, then $s$ divides 15.
:::

::: quiz
How many dots can a network have if each dot has 4 lines and two steps are always enough?
- [x] At most 17
- [ ] Exactly 17 is possible
> The limit is 4² + 1 = 17. But 4 is not on the list, so 17 is not reached.

Why does 57 appear on the list?
- [x] 4 × 57 − 3 = 225 is 15 squared, and 15 divides 15
- [ ] Someone has seen the network
> The numbers allow it. Whether it exists is unknown.
:::

::: recap
Perfectly tight networks can exist only for 2, 3, 7 and perhaps 57 lines per dot. The last one has been sought for over sixty years.
:::
