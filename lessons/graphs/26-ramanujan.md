---
title: The best possible connections
part: 5
blurb: Networks that touch the limit, and numbers from number theory.
---
How good can an expander be? If every dot has $d$ lines, how small can all the other eigenvalues be?

::: demo kesten
Draw random networks with three lines per dot. The two marks show the limit.
:::

::: theorem The Alon–Boppana Theorem
In {g:large networks} with $d$ lines at every dot, the {a:second eigenvalue} cannot stay {a:below $2√(d - 1)$}.
:::

This number comes from the endless tree in which each dot has $d$ lines. Every large network looks like this tree if you look only a few steps away.

A network whose other eigenvalues all lie within the limit is called a {g:Ramanujan graph}. It is as well connected as theory allows.

## Built from prime numbers

In 1988 Alexander Lubotzky, Ralph Phillips and Peter Sarnak, and independently Grigory Margulis, built the first endless families. Their networks are Cayley graphs, and that they are optimal follows from a deep theorem about numbers. Srinivasa Ramanujan had guessed a form of it in 1916, and it was proved as part of the Weil conjectures ([geometry course](21-clock-arithmetic.html)). That explains the name. But the method works only if $d - 1$ is a prime, or a power of one.

::: theorem Ramanujan networks of every degree (Marcus, Spielman and Srivastava, 2013)
For {a:every $d$ from 3 on} there are {g:endlessly many two-team networks} that are {a:Ramanujan}.
:::

Their proof uses the polynomials of lesson 29.

## What does chance do?

Joel Friedman proved in 2003 that random networks *almost* reach the limit. Do they really reach it? At the end of 2024 Jiaoyang Huang, Theo McKenzie and Horng-Tzer Yau showed: about 69 percent of all large ones do. So even without two teams, there are Ramanujan networks for every degree.

::: precise
A $d$-regular graph is Ramanujan if each eigenvalue other than $±d$ satisfies $|λ| ≤ 2√(d - 1)$. For $d = 3$ the bound is $2√2 ≈ 2.83$.
:::

::: quiz
Where does the number $2√(d - 1)$ come from?
- [x] From the endless tree with $d$ lines at each dot
- [ ] From measurements
> A large network looks like the tree near most of its dots.

You draw a large network at random with three lines at each dot. How likely is it to be Ramanujan?
- [ ] Practically impossible
- [x] About 69 percent
> This was proved only at the end of 2024.
:::

::: recap
There is a limit to how good a sparse network can be. Ramanujan graphs reach it, and chance reaches it more often than not.
:::
