---
title: Links that cannot be avoided
part: 5
blurb: Six dots in space, all joined, always contain two linked rings.
---
In space no two lines need to cross. There every network can be drawn. So is there nothing left to find out? There is: rings can be {g:linked}, like the links of a chain.

::: demo tg-link
Six dots in space, all joined. Go through the ten pairs of triangles. Which are linked?
:::

Take six dots in space and join them all. The six dots can be divided into two triangles in {a:ten} ways. Are two of them linked? Move the dots as you like, bend the lines: *at least one* pair is always linked.

::: theorem The Conway–Gordon–Sachs Theorem (1983)
If {a:six dots} in space are {g:all joined}, there are always {g:two triangles that are linked}. With {a:seven dots} there is always a {g:round trip that is knotted}.
:::

The proof is wonderfully simple. Count the linked pairs. Now pull one line through another. For every pair to which that matters, the linking changes, and there are always exactly *two* such pairs. So the number changes by an even amount. In one example it is 1. So it is always {a:odd}, and hence never zero.

Which networks can be placed in space without any links? This property too is preserved when shrinking. So there is a finite list. Robertson, Seymour and Thomas found it: there are {a:7} culprits. $K_6$ and the Petersen network are among them.

::: precise
For $K_6$ the sum of the linking numbers mod 2 over all ten pairs of disjoint triangles is 1. For $K_7$ the sum of the Arf invariants over all Hamiltonian cycles is 1 mod 2. A graph has a linkless embedding if and only if it has no minor in the Petersen family (Robertson, Seymour and Thomas, 1995).
:::

::: quiz
Why can the number of linked pairs never be zero?
- [x] It is always odd
- [ ] Because space is too small
> Pulling one line through another only changes it by even amounts.

How many culprits are there for networks without links?
- [ ] Two
- [x] Seven
> They are called the Petersen family.
:::

::: recap
Six dots in space that are all joined always contain two linked triangles, however they are placed.
:::
