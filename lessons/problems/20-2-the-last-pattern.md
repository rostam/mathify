---
title: The last pattern
part: 20
blurb: Only the slowest one survives.
---
Every pattern of heat can be taken apart into simple {g:waves}, like a chord into tones. Joseph Fourier discovered this. And here comes the point: **the finer the wave, the faster it disappears.**

This is easy to understand. In a fine wave hot and cold lie close together, so they balance quickly. In a coarse wave the heat has a long way to go.

::: demo px-tones
Mix three waves and let time pass. Which one is left?
:::

For a rod, a wave with twice as many hills disappears {a:four times} as fast. After a short time only the coarsest one is visible: warm on one side, cold on the other.

::: theorem The slowest pattern wins
In {g:every wrapped body}, almost every start leads to {a:the same last pattern}: the one that disappears most slowly.
:::

It does not matter where you held the flame. The last pattern belongs to the **shape of the body** and not to the start. Every shape has its own, just as every drum has its own lowest tone.

So we can ask more precisely: where does this last pattern have its hottest and its coldest place? For the rod the answer is clear: at the two ends.

::: precise
The patterns are the Neumann eigenfunctions $−Δu = μu$. Heat multiplies each of them by $e^{−μt}$. For large $t$ the smallest positive $μ$ dominates. On an interval of length 1 the patterns are $cos(kπx)$ with $μ = k^2 π^2$.
:::

::: quiz
Which waves disappear first?
- [x] The fine ones
- [ ] The coarse ones
> Hot and cold lie close together there.

What does the last pattern depend on?
- [x] The shape of the body
- [ ] The place where it was heated
> Only very special starts are an exception.
:::

::: recap
Heat patterns consist of waves. The fine ones disappear quickly, and the slowest pattern remains. It belongs to the shape of the body.
:::
