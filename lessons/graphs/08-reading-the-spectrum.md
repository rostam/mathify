---
title: What the notes reveal
part: 2
blurb: Lines, triangles and two teams, all from one short list.
---
Suppose somebody gives you only the spectrum of a network, a list of numbers. What can you find out?

::: demo spectrum
Compare the networks. Each blue point is an eigenvalue.
:::

::: theorem What you can read off
From the {a:spectrum} alone you can find the number of {g:dots}, of {g:lines} and of {g:triangles}. You can also tell whether the dots can be split into {g:two teams} so that all lines run between the teams.
:::

## How it works

- **Dots**: count the eigenvalues.
- **Lines**: square all eigenvalues and add up. You get twice the number of lines.
- **Triangles**: take the third power instead. You get six times the number of triangles.

This follows from lesson 3. Adding up the $k$-th powers counts all closed walks of $k$ steps.

## Two teams

If the dots split into two teams, take any pattern and change the sign on one team. The result is again a pattern in balance, with the opposite eigenvalue. So the spectrum is *symmetric around zero*. Conversely, if it is symmetric, there are no closed walks with an odd number of steps, and then two teams are always possible.

Such networks are called {g:bipartite}. They appear whenever two kinds of things meet: people and films, students and courses, plants and the insects that visit them.

::: precise
The sum of $λ_i^k$ equals $tr(A^k)$, the number of closed walks of length $k$. A graph is bipartite exactly when its spectrum is symmetric about 0.
:::

::: quiz
The squares of all eigenvalues add up to 20. How many lines are there?
- [x] 10
- [ ] 20
> Each line gives two closed walks of two steps, one from each end.

A network contains a triangle. Can its spectrum be symmetric around zero?
- [ ] Yes
- [x] No
> Three dots that are all joined cannot be split into two teams.
:::

::: recap
The spectrum knows dots, lines, triangles and whether there are two teams. Powers of eigenvalues count closed walks.
:::
