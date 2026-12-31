---
title: Circles that touch
part: 5
blurb: Riemann’s theorem with coins.
---
A holomorphic map turns {g:tiny circles into tiny circles}. After all it only turns and enlarges. In 1985 William Thurston turned this around. Take *real* circles, small but not infinitely small, and let them play the part of the map.

Fill a region with equal coins that touch each other. Now look for a second pattern inside a disc: with {g:the same contacts}, but in which the outer coins touch the edge of the disc. The sizes may change.

::: demo ca-pack
Follow a circle from the left to the right.
:::

That there is always such a pattern was already known to Paul Koebe in 1936.

::: theorem Koebe, Andreev and Thurston
For {g:every network that can be drawn without crossings} there are {a:circles, one for each dot}, which {g:touch exactly when their dots are joined}.
:::

Thurston suspected that this gives Riemann’s map. If the coins become smaller and smaller, then “left coin goes to right coin” should become exactly the map from lesson 25. In 1987 Burton Rodin and Dennis Sullivan proved it.

::: theorem Rodin and Sullivan (1987)
With {g:finer and finer coins} the pattern approaches the {a:Riemann map}.
:::

Why is that beautiful? A deep theorem about smooth functions now has a version that a child can lay with coins. And a computer can work with it. The figure finds the sizes in a very simple manner. Every coin looks to see whether its six neighbours fit around it exactly. If there is a gap, it shrinks a little. If they are too crowded, it grows. After some rounds all is settled.

With this method maps of the human brain have been drawn. And there is a bridge to networks: from the coins one can read off where a large network is best cut in two.

::: precise
Given a triangulation of a closed disc, there is a circle packing in $𝔻$ with that contact graph and with boundary circles internally tangent to the unit circle, unique up to automorphisms of $𝔻$. The hexagonal packings of a simply connected domain with mesh $ε → 0$ converge locally uniformly to the Riemann map.
:::

::: quiz
What stays the same between the two patterns?
- [ ] The sizes of the circles
- [x] Who touches whom
> The sizes adapt, so that everything fits into the disc.

What happens as the coins become smaller?
- [x] The pattern approaches Riemann’s map
- [ ] The pattern falls apart
> It was Thurston’s guess, and Rodin and Sullivan proved it.
:::

::: recap
Patterns of touching circles imitate holomorphic maps. With finer and finer circles they turn into the Riemann map.
:::
