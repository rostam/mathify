---
title: Every edge once
part: 26
blurb: The easy sister.
---
Let us change one word: visit every **edge** exactly once instead of every corner. In 1736 Leonhard Euler was asked this about the seven bridges of Königsberg.

Suddenly it is easy. Each time you pass through a corner, you use one edge to arrive and {a:one to leave}. So the edges at each corner go in pairs. If {g:a corner} has an odd number of edges, then you must start or end there.

::: demo px-onestroke
Choose a drawing. Can it be drawn in one stroke without lifting the pen?
:::

::: theorem Euler's Theorem (1736)
A connected network can be drawn {g:in one stroke} exactly if {a:at most two corners} have an odd number of edges.
:::

Compare! For edges, counting at each corner is enough. For corners nobody knows a simple test, and there is a good reason: the question of a round trip is one of the [hard puzzles](@4.3). Whoever could always answer it quickly could solve thousands of other puzzles too.

So one looks for **special** networks in which a round trip certainly exists.

::: precise
A closed walk using every edge once exists exactly if the graph is connected and all degrees are even. Deciding whether a graph has a Hamiltonian cycle is NP-complete, even for planar cubic graphs (Garey, Johnson and Tarjan, 1976).
:::

::: quiz
When can you draw a figure in one stroke?
- [x] If at most two corners have an odd number of edges
- [ ] If it has at most seven edges
> Those corners are the start and the end.

What about visiting every corner once?
- [x] No simple test is known
- [ ] The same test works
> The two tasks sound alike but are very different.
:::

::: recap
Using every edge once is easy to decide. Visiting every corner once is hard. A small change can alter a problem completely.
:::
