---
title: How do you measure a space of shapes?
part: 2
blurb: A ruler for moduli space, and a picture of the smallest one.
---
To ask how large moduli space is, we need a way of measuring in it. There is a natural one, named after André Weil and Hans Petersson. It looked very complicated for a long time, until Scott Wolpert found a wonderfully simple description.

::: theorem Wolpert’s Formula (1980s)
In the dials of lesson 7, the {a:Weil–Petersson volume} is simply {a:length times twist}, multiplied over all cuts. It {a:does not matter} which {g:cuts} you choose.
:::

So for a surface with only two dials, volume is just the ordinary area in a plane with the axes "length" and "twist".

## Let us measure one

For the torus with a cusp we can draw the entire moduli space. To have each shape only once, we always take the *shortest* loop as the seam, and we stop twisting at half a turn to each side.

::: demo region
Fill the region with small squares. How large is its area?
:::

The region is thin on the left, where the shortest loop is tiny. It ends on the right: on this surface there is always a loop shorter than 1.93.

So the area is about 1.645. That is a famous number: $π^2/6$, the value of $1 + 1/4 + 1/9 + 1/16 + …$. Why on earth would it appear here?

The boundary curves of the region are awkward, so an exact calculation is hard. For surfaces with more holes nobody can even describe the region. In the next part you will see how Mirzakhani got around this in one elegant step.

::: precise
The symplectic form is $ω = ∑dℓ_i ∧ dt_i$, and the volume form is $ω^{3g-3}/(3g - 3)!$. The volume of $M_{1,1}$ is $π^2/6$, or $π^2/12$ if one counts each surface with weight 1/2 because of its hidden half-turn.
:::

::: quiz
What is so good about Wolpert's formula?
- [x] The volume can be calculated with simple dials, whichever cuts you take
- [ ] It gives the volume of all spaces at once
> The formula tells you how to measure. The measuring itself is still hard.

Why do we stop twisting at half a turn?
- [x] Beyond that, the same shapes come again
- [ ] The surface would tear
> A full turn gives the same surface with other names.
:::

::: recap
Volume in moduli space is length times twist. For the smallest space it is $π^2/6$, but the direct way does not work for larger ones.
:::
