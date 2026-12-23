---
title: Networks grown from symmetry
part: 4
blurb: Draw a group, and you get a network that looks the same everywhere.
---
Put $n$ dots on a circle. Choose a jump, say 3, and join each dot to the ones 3 places further on. Every dot is treated alike. So the network looks the same from every dot.

::: demo cayley
Choose the number of dots and two jumps.
:::

This works for any {a:group}. Make a dot for each element, choose a few basic moves, and draw a line wherever a move leads from one element to another. The result is a {g:Cayley graph}, named after Arthur Cayley, who drew the first in 1878.

An example: the positions of Rubik's cube form a group with about 43 quintillion elements. The turns of the faces are the moves. A solution is a path back to the start. In 2010 it was shown that 20 moves are always enough, and some positions need them all.

::: theorem Sabidussi’s Theorem (1958)
A network in one piece is a {g:Cayley graph} exactly when it has a {a:group of symmetries} that can move any dot to any other in {a:exactly one way}.
:::

## Ready-made notes

For circles with jumps we get the eigenvalues for free. The patterns in balance are waves that go round the circle a whole number of times.

::: theorem The notes of a circular network
For $n$ dots on a circle with jumps $a$ and $b$, the {a:eigenvalues are $2cos(2πka/n) + 2cos(2πkb/n)$}, for $k = 0, 1, …, n - 1$.
:::

This is the same mathematics that splits a sound into pure tones. So for symmetric networks, algebra does all the work. Part 5 will use such networks to build the best connections in the world.

::: precise
For a group $Γ$ and a set $S = S^{-1}$ of generators, $Cay(Γ, S)$ joins $g$ and $gs$ for all $s$ in $S$. For abelian $Γ$ the eigenvectors are the characters, with eigenvalues $∑_{s ∈ S}χ(s)$.
:::

::: quiz
You have 12 dots and one jump of 4. Is the network in one piece?
- [ ] Yes
- [x] No
> From 0 you only reach 4 and 8. The jumps fall into step with the circle.

What does a path in a Cayley graph correspond to?
- [x] A sequence of basic moves
- [ ] A single element
> Solving a puzzle means finding a path back to the start.
:::

::: recap
A Cayley graph draws a group. It looks the same from every dot, and its notes come from simple waves.
:::
