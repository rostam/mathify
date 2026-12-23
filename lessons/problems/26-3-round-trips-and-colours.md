---
title: Round trips and colours
part: 26
blurb: Tait's beautiful mistake.
---
Why did people look for round trips on solids? Because of **maps**. In 1852 the question arose whether four colours are enough to colour every map so that neighbouring countries differ.

In 1884 Peter Tait had an idea. If there is {g:a round trip} along the borders, it divides the map into an inside and an outside. Inside, the countries form a chain that branches but never closes. So {a:two colours} are enough there. Outside, two others are. Together that makes {a:four}.

::: demo px-tait
Choose a map. The round trip divides it into inside and outside.
:::

Tait claimed: every such solid has a round trip. Then the four-colour theorem would be proved! For 62 years nobody found a mistake, but nobody found a proof either.

::: theorem Tutte's counterexample (1946)
There is {g:a solid with 46 corners}, three edges at each, that has {a:no round trip}.
:::

William Tutte, who had cracked German ciphers in the war, built it from three equal pieces. Each piece allows a trip only in certain ways, and the three do not fit together. So Tait's way to the four colours was closed. They were proved in 1976 by other means.

::: precise
By Steinitz's theorem, networks of convex solids are exactly the planar 3-connected graphs. Tait conjectured that all cubic ones are Hamiltonian. The smallest counterexamples have 38 vertices.
:::

::: quiz
How does a round trip give four colours?
- [x] Two colours inside and two others outside
- [ ] One colour for each edge
> Inside and outside the countries never form a closed ring.

What did Tutte show?
- [x] Some solids have no round trip
- [ ] Four colours are not enough
> Four colours are always enough. Only Tait's way of proving it failed.
:::

::: recap
A round trip along the borders gives a colouring with four colours. But not every solid has such a trip.
:::
