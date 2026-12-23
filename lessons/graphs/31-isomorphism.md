---
title: Telling networks apart
part: 6
blurb: Back to the question of lesson 1, now with better tools.
---
Are two networks the same? In practice computers are very good at this. The trick is simple. Colour all dots alike. In each round, every dot looks at the colours of its neighbours. Dots that see different things get different colours.

::: demo refine
Take more rounds. Do the two networks ever look different?
:::

If the numbers of colours ever disagree, the networks are different. This settles nearly every case at once. But there are pairs that trick it, such as a ring of six and two triangles: in both, every dot sees just two neighbours like itself.

## How hard is it really?

::: theorem Babai’s Theorem (2015–17)
Whether two networks with $n$ dots are {g:the same} can be decided in a time that is {a:only slightly more than a power of $n$}.
:::

László Babai's proof uses groups of symmetries, and stands on decades of work. A gap was found in January 2017, and he repaired it within days. For most problems of this kind we know either a fast method or good reasons why there is none. Here we still do not know whether a truly fast method exists.

## Knowing something by its visitors

::: theorem Lovász’s Counting Theorem (1967)
Two networks are the {g:same} exactly when, for {a:every} small network, there are {a:equally many ways} to map it into the one and into the other.
:::

And here is a beautiful link. If you count only the maps from *trees*, you learn exactly as much as from the colouring game above. If you count only the maps from *rings*, you learn exactly the spectrum. So different tools amount to different kinds of visitors.

The colouring game has become important again. Learning machines that work on networks, for example to predict what a molecule does, cannot see more than it sees.

::: precise
Babai: time $exp((log n)^{O(1)})$. Lovász: $G ≅ H$ iff $hom(F, G) = hom(F, H)$ for all graphs $F$. For cycles $F = C_k$, $hom(C_k, G) = tr(A^k)$.
:::

::: quiz
The colouring game finds no difference between two networks. What follows?
- [ ] They are the same
- [x] They may still be different
> The ring of six and the two triangles look the same to it.

Which small networks do you count to learn the spectrum?
- [x] Rings
- [ ] Trees
> A map from a ring is a closed walk, as in lesson 8.
:::

::: recap
A simple colouring game tells most networks apart. Whether there is a fast method that always works is still open.
:::
