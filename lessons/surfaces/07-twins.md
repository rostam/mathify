---
title: Every map has a twin
part: 2
blurb: Swap regions and dots, and you get a second network.
---
Take a map. Put a capital city in each country. Whenever two countries share a border, build a road between their capitals across that border. The roads form a new {g:network}, and it is planar again. It is called the {g:dual}, the twin.

::: demo tg-dual
Fade from one solid to its twin. Watch the numbers.
:::

Do the same with the twin, and you get the old map back. What was a region becomes a dot, and what was a dot becomes a region. Each line becomes a line that crosses it.

::: theorem Duality
Every {g:connected planar drawing} has a {g:twin}. {a:Dots and regions change places}, and the {a:number of lines} stays the same.
:::

Cube and octahedron are twins: 8 corners and 6 faces on one side, 6 corners and 8 faces on the other. Both have 12 edges. The tetrahedron is its own twin.

This exchange is a gift. Each theorem about dots becomes a theorem about regions, for free. For example, there is always a dot with at most five neighbours. So on each map in which at least three borders meet at each corner, there is a {g:country} with {a:at most five neighbouring borders}.

And above all, *colouring countries* is the same as *colouring dots*. So from now on we colour dots.

Hassler Whitney showed in 1932 that only planar networks have a twin in this sense. So one can recognize "can be drawn on paper" without drawing at all.

::: precise
The dual $G′$ of a connected plane graph has one vertex for each face and one edge $e′$ for each edge $e$. $G″ = G$. Cycles of $G$ correspond to minimal cuts of $G′$. Whitney: a graph has an abstract dual if and only if it is planar.
:::

::: quiz
What does a region become in the twin?
- [x] A dot
- [ ] A line
> And dots become regions.

A map has 20 corners and 30 borders. How many regions does its twin have?
- [ ] 12
- [x] 20
> Corners of the map become regions of the twin. The map itself has 12 regions.
:::

::: recap
The twin exchanges dots and regions. So colouring a map is the same as colouring the dots of a network.
:::
