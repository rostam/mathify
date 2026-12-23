---
title: Circles that cross
part: 24
blurb: An upper limit.
---
How do you show that something is impossible? Draw {g:a circle of radius 1} around each point. Two points have distance 1 exactly if one lies on the other's circle. So we count how often {a:points lie on circles}.

::: demo px-circles
Drag the points. How many pairs have distance 1?
:::

Two circles meet {a:at most twice}. So for any two points there are at most two others at distance 1 from both. From this alone it follows that there cannot be all too many pairs.

And it goes further, with an idea from [the brick factory](@16.4). Regard the arcs between neighbouring points on a circle as lines of a network. If there are very many pairs, there are very many lines, and then they **must cross very often**. But the circles can only cross at most twice for each two. So there cannot be all that many.

::: theorem Spencer, Szemerédi and Trotter (1984)
Among {g:$n$ points} there are at most about {a:$n^{4/3}$} pairs at distance 1.
:::

For a thousand points this is about 10,000 times a fixed number. For decades nobody could lower the power 4/3 even a little.

::: precise
Counting common neighbours gives $n^{3/2}$. The crossing lemma gives $n^{4/3}$ (Székely, 1997). This second argument uses hardly anything about circles. For other curves with the same crossing rule, 4/3 is really attained.
:::

::: quiz
What does it mean if a point lies on another's circle?
- [x] The two have distance 1
- [ ] The two lie at the same place
> The circle has radius 1.

How often can two circles of the same size meet?
- [x] At most twice
- [ ] As often as you like
> Two different circles have at most two points in common.
:::

::: recap
With circles, a question about distances becomes one about crossings. This gives the upper limit $n^{4/3}$.
:::
