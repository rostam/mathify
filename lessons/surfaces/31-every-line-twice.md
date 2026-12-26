---
title: Every line exactly twice
part: 6
blurb: An old riddle about round trips, solved in July 2026, and its connection with surfaces.
---
Look at a cube. Go once around each of its six faces. Then you have walked along *every edge exactly twice*. This always works if a network is drawn on a surface and each region has a proper round trip as its border.

But what if you do *not* know a surface? Can one still find round trips that together use each line exactly twice?

::: demo tg-twice
Go through the round trips. At the end each line has been used twice.
:::

There is one obvious obstacle: a {g:bridge}, that is a line whose removal cuts the network in two. No round trip crosses it. If there is no bridge, it should always work. George Szekeres and Paul Seymour stated this in the 1970s, and William Tutte had thought about it even earlier.

::: theorem The Cycle Double Cover Theorem (announced in July 2026)
In every {g:network without a bridge} there are {g:round trips} that together use {a:every line exactly twice}.
:::

OpenAI published the proof in July 2026. An AI model had found it. It is only a few pages long, and mathematicians have checked it in their own way: Jim Geelen and Sang-il Oum each wrote an account in their own words within days.

## The idea

One gives each line a pair of eight colours, so that at each dot each colour occurs an even number of times. Then each colour draws round trips, and every line has two colours. An older theorem by François Jaeger already gives a suitable single label for each line. Whether it can be turned into *pairs* is a system of simple equations. And one can show that this system never contradicts itself.

## And the surfaces?

If you glue a disc into each round trip, a surface should arise. If three lines meet at every dot, that is exactly what happens. In other networks several sheets can meet at one dot. So the stronger question remains {a:open}: can every network that does not fall apart when one dot is removed be drawn on *some* surface so that no region touches itself?

::: precise
Theorem: every bridgeless graph has a cycle double cover (expositions: arXiv 2607.15399 and 2607.16356). The proof turns a nowhere-zero $F_2^3$-flow into an assignment of pairs of elements of $F_2^3$. The strong embedding conjecture, that every 2-connected graph has a closed 2-cell embedding in some surface, follows for cubic graphs and is open in general.
:::

::: quiz
Which lines can lie on no round trip?
- [x] Bridges
- [ ] Very long lines
> Whoever crosses a bridge cannot return without using it again.

What is still open?
- [ ] Whether the round trips exist
- [x] Whether every such network can be drawn on a surface so that no region touches itself
> For networks with three lines at each dot it follows from the new theorem.
:::

::: recap
Without a bridge there are always round trips that use each line exactly twice. The proof is from 2026, and the stronger question about surfaces is still open.
:::
