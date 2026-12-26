---
title: The one exception
part: 4
blurb: On the Klein bottle the formula is wrong, and only there.
---
There is a version of Heawood’s formula for surfaces with crosscaps as well. It predicts: projective plane {a:6}, Klein bottle {a:7}, and so on. For the projective plane it is right. What about the {g:Klein bottle}?

::: demo tg-ant
Let the traveller go on. On which surface do they come back as a mirror image?
:::

The Klein bottle resembles the torus. It too is made from a square. But one pair of edges is joined *with a twist*. The Euler number is {a:0} for both. So if you only count, seven dots with 21 lines and 14 triangles would fit here as well.

In 1934 Philip Franklin tried it, and it does not work. You can lay the triangles together one after another. At each dot you have hardly any choice. And in the end you are *forced* onto the torus. Seven dots know which surface they belong to.

::: theorem Franklin’s Theorem (1934)
Every {g:map on the Klein bottle} can be coloured with {a:six colours}, although {a:the formula predicts seven}.
:::

For surfaces with crosscaps this is the {a:only} exception. Ringel proved that in the 1950s: on all others the formula is exactly right.

The moral: counting alone is not enough. Euler’s number says that something is *possible in terms of quantity*. Whether it really exists is a second question. That is the same trap Heawood had fallen into.

::: precise
$χ(N_2) = 6$, whereas $⌊(7 + √(1 + 24k))/2⌋ = 7$ for $k = 2$. $K_7$ does not embed in the Klein bottle, since its triangulation with $χ = 0$ is unique up to isomorphism and orientable. For $k ≠ 2$ the formula is exact (Ringel, 1954 and 1959).
:::

::: quiz
What do torus and Klein bottle have in common?
- [x] The Euler number 0
- [ ] The same number of colours
> The torus needs up to 7 colours, the Klein bottle only up to 6.

Why does the formula fail here?
- [ ] Heawood miscalculated
- [x] Seven dots that are all joined would fit in number, but such a drawing does not exist
> The triangles inevitably close up to a torus.
:::

::: recap
On the Klein bottle six colours are enough, although the formula says seven. It is the only exception.
:::
