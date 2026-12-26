---
title: Large networks from tiny plans
part: 4
blurb: One dot and three loops contain the whole map of seven countries.
---
How do you draw a thousand dots, all joined, without crossings? Nobody can do that by hand. The trick: use {g:symmetry}. You draw only a tiny plan and *unfold* it.

::: demo tg-unfold
Choose the steps on the loops and the number of dots. The plan on the left unfolds into the network on the right.
:::

The plan has just one dot and a few loops. On each loop there is a {a:step length}. Unfolding means: take $n$ dots in a circle. A loop with step 2 becomes lines from each dot to the one after next. With the steps 1, 2 and 3 and seven dots you get all lines of $K_7$. And if the plan was drawn on a surface, its unfolding is drawn on a surface as well.

::: theorem Unfolding (Gustin 1963, Gross 1974)
From a {g:small network on a surface}, with {a:step lengths} on its lines, you get a {g:large network on a surface}. {a:How many regions} the large one has can be calculated from the small one.
:::

What do you have to watch? If you go around a region of the plan and add up the steps, the best result is {a:0}, counted on a clock with $n$ hours. Then the region stays as small as it was. This is reminiscent of the rules for electric current: what flows into a node must flow out again. That is why such plans were called {g:current graphs}. For the map colour theorem one had to find suitable plans for all twelve cases.

The idea is the same as with the [covering surfaces in topology](algebraic-topology.html): something large looks the same everywhere, locally, as something small.

::: precise
A voltage graph is an embedded graph with elements of a group $Γ$ on its directed edges. The derived graph has vertex set $V × Γ$ and embeds so that a face of length $k$ whose boundary has net voltage of order $r$ lifts to $|Γ|/r$ faces of length $kr$. Current graphs are the duals.
:::

::: quiz
Which steps give all lines with seven dots?
- [x] 1, 2 and 3
- [ ] Only 1
> The distances in a circle of seven are 1, 2 and 3.

What should the steps around a region add up to?
- [ ] As much as possible
- [x] Zero, on the clock
> Then the region closes at once and remains small.
:::

::: recap
A small plan with step lengths unfolds into a large, symmetric network. So one can draw networks of any size.
:::
