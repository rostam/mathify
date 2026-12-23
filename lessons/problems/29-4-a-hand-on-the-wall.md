---
title: A hand on the wall
part: 29
blurb: Finding the way without luck.
---
Perhaps you know the trick: **keep one hand on the wall** and walk on. In many mazes this certainly leads to the exit, without dice and without a notebook.

::: demo px-wall
Choose a maze and start. Does the hand on the wall always help?
:::

But if you start at {g:an island}, that is, a block of walls that is not joined to the outer wall, you walk round in circles for ever. So the trick does not work in every maze.

For a long time it was open whether there is **any** certain method with a tiny memory. In 2005 Omer Reingold found one.

::: theorem Reingold's Theorem (2005)
In {g:every maze whose passages can be used both ways}, one can find the way {a:without luck and with a tiny notebook}.
:::

His idea: change the maze in thought. Rebuild it step by step into a network in which **everything is close to everything else**, although each place has only few passages. In such a network it is enough to try all short ways. And one can carry out the rebuilding on the fly, without writing the new network down.

::: precise
Reingold's theorem says that undirected connectivity lies in L. He uses the zig-zag product of expanders by Reingold, Vadhan and Wigderson. An expander is a sparse network without bottlenecks.
:::

::: quiz
When does the hand on the wall fail?
- [x] When you touch an island of walls
- [ ] When the maze is large
> Then you go round the island for ever.

What was Reingold's idea?
- [x] To rebuild the maze so that all ways become short
- [ ] To mark all walls
> For marks a tiny notebook has no room.
:::

::: recap
For mazes whose passages go both ways, no luck is needed. Omer Reingold found a certain method with a tiny memory.
:::
