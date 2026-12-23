---
title: Counting pairs
part: 15
blurb: What the permanent is good for.
---
Four people are to take on four jobs. Not everyone can do everything. {g:In how many ways can the jobs be shared out}, so that each person gets a job they can do?

Write a table with a row for each person and a column for each job. Put {a:1} if they can do it and {a:0} if not. Every way of sharing out is a choice of one cell from each row and each column. Its product is 1 if all goes well, and otherwise 0. So the sum of all products counts the ways. **That is the permanent!**

::: demo px-jobs
Tap the cells. Watch the number of ways and the determinant.
:::

Note the difference.

- *Is there a way at all?* That is easy. There are fast methods for it.
- *How many ways are there?* That is the permanent, and it is terribly hard.

::: theorem Valiant's Theorem (1979)
Counting {g:all pairings} is as hard as counting the solutions of {a:any puzzle} whose solutions are easy to check.
:::

Leslie Valiant thus showed that one can translate all counting puzzles into permanents, just as one can translate all puzzles [into 3-SAT](@4.3). If you could calculate permanents quickly, then you could solve all the hard puzzles too.

::: precise
Computing the permanent of a 0-1 matrix is #P-complete, although deciding whether a perfect matching exists is in P. Toda (1991) showed that counting is at least as powerful as the whole polynomial hierarchy.
:::

::: quiz
What does the permanent of a table with zeros and ones count?
- [x] The ways of sharing out all the jobs
- [ ] The number of ones
> One cell from each row and column, and all of them must be 1.

What is easy?
- [x] To decide whether there is a way
- [ ] To count all the ways
> Counting can be far harder than finding.
:::

::: recap
The permanent counts in how many ways people and jobs can be matched. This counting is as hard as any other counting puzzle.
:::
