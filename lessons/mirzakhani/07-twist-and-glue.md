---
title: Sewing with a twist
part: 1
blurb: How a handful of numbers describes the shape of a whole surface.
---
Now sew the pants together again. Two openings fit if they have the *same length*. But there is a choice: before you sew, you can turn one side a little. The seam stays the same, but the surface has another shape.

::: demo glue
Turn one side. The seam keeps its length, but the loop that crosses it changes.
:::

So each cut carries {a:two numbers}: its {a:length} and its {a:twist}.

::: theorem The Fenchel–Nielsen Theorem
A shape of a surface with $g ≥ 2$ holes is described completely by {a:$3g - 3$ lengths} and {a:$3g - 3$ twists}. All positive lengths and all twists are possible.
:::

Together these are $6g - 6$ numbers. For the pretzel there are 6. So its shape has six dials that you can turn independently.

Remember the number $6g - 6$. In lesson 17 it will turn up in a place where nobody would expect it.

## An example you can calculate

The figure shows a torus with a single point pushed out to infinity, a {g:cusp}. It has two dials: length and twist. This is the smallest surface in the saddle world, and we shall use it as a test case in the whole course. On it, all calculations can be done by hand.

::: precise
For a once-punctured torus with a simple geodesic of length $ℓ$ and twist $t$, the shortest crossing curve that the twist acts on has length $m$ with $cosh(m/2) = coth(ℓ/2) cosh(t/2)$.
:::

::: quiz
How many dials does the shape of a surface with 3 holes have?
- [x] 12
- [ ] 6
> 6 × 3 − 6 = 12: six lengths and six twists.

What happens to the length of the seam when you twist?
- [x] It stays the same
- [ ] It grows
> Only the loops that cross the seam get other lengths.
:::

::: recap
Length and twist at each seam: these $6g - 6$ numbers describe the whole shape.
:::
