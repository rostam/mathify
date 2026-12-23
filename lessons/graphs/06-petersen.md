---
title: The most famous network
part: 1
blurb: Ten dots, fifteen lines, and a talent for spoiling guesses.
---
The {g:Petersen graph} has 10 dots with 3 lines each. Donald Knuth wrote that it serves as a counterexample to many hopeful guesses about what might be true for all networks.

Here is a neat way to build it. Take the numbers 1 to 5. For each *pair* of them, make a dot. Join two dots if their pairs have {g:no number in common}.

::: demo petersen
Choose a dot. Its neighbours are the pairs that share nothing with it.
:::

## What makes it special

::: theorem Properties of the Petersen graph
Two {g:joined} dots have {a:no common neighbour}. Two dots that are {g:not joined} have {a:exactly one}. The network has {a:120 symmetries}.
:::

The first part is easy to see. If two pairs are disjoint, only one number is left over, and you cannot make a third pair out of it. For the second, take pairs that share a number, such as 12 and 13. Only 4 and 5 are free for both, so 45 is the only common neighbour.

The symmetries come from shuffling the numbers 1 to 5, in 120 ways. So a network that looks fivefold really has far more symmetry than any drawing can show.

## What it refuses to do

- You cannot draw it on paper without crossings.
- There is no round trip that visits each dot exactly once. If you leave out any one dot, there is.
- You cannot colour its lines with three colours so that the lines at each dot all differ.

It will come back in part 4, as one of only a few networks that are as tight as possible.

::: precise
It is the Kneser graph $K(5, 2)$, a strongly regular graph with parameters $(10, 3, 0, 1)$. Its automorphism group is the symmetric group $S_5$.
:::

::: quiz
Which dot is joined to 12?
- [x] 35
- [ ] 23
> 35 shares no number with 12, while 23 shares the 2.

How far apart can two dots of the Petersen graph be?
- [x] Two steps at most
- [ ] Five steps
> If they are not joined, they have a common neighbour.
:::

::: recap
The Petersen graph is made from pairs of five numbers. It is small, very symmetric, and an exception to many rules.
:::
