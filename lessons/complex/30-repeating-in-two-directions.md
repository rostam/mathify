---
title: Repeating in two directions
part: 6
blurb: Wallpaper made of functions.
---
The sine repeats in *one* direction. Is there a function that repeats in two, to the right *and* upwards, like wallpaper?

::: demo ca-lattice
Pull the yellow dot and change the tile.
:::

::: theorem Double Repetition Has a Price
A holomorphic function with {g:two directions of repetition} and {a:no pole} is {a:constant}. With poles there must be {a:at least two in each tile}, counted with repetition.
:::

The first part is Liouville once more. Everything happens in one tile, and it cannot run away there. So the function is bounded, and therefore constant. For the second part walk around a tile. Opposite sides cancel, so the residues add up to zero. A single simple pole is therefore impossible.

The simplest example has one double pole in each tile. Karl Weierstrass gave it its own letter, a curly {a:℘}. Every other such function can be put together from ℘ and its derivative.

## From wallpaper to a ring

Roll up the tile: glue the left edge to the right, then the bottom to the top. You get a {g:ring}. A function that repeats in both directions is really a function on a ring.

And now comes a wonder. ℘ and its derivative fulfil an equation:

$$y^2 = 4x^3 - ax - b$$

This is an *elliptic curve*. So such a curve is, seen in complex numbers, nothing but a ring! And since one can add on the page, one can add points on the curve as well. Many of the secure connections on the internet rest on this addition, with whole numbers on a clock in place of complex ones. The course on [algebraic geometry](18-elliptic-curves.html) tells more.

The name comes from the ellipse. Whoever wants to know the length of an ellipse, or the exact time a pendulum needs for a large swing, meets integrals. Niels Henrik Abel and Carl Jacobi turned them around in the 1820s, and out came these functions.

::: precise
$℘(z) = 1/z^2 + ∑ (1/(z - w)^2 - 1/w^2)$ over nonzero $w$ in the lattice $Λ$. Then $(℘')^2 = 4℘^3 - g_2 ℘ - g_3$, and $z ↦ (℘(z), ℘'(z))$ is an isomorphism from $ℂ/Λ$ to the curve. The field of elliptic functions is $ℂ(℘, ℘')$.
:::

::: quiz
Why can there not be just one simple pole in each tile?
- [x] The sum of the residues must be zero
- [ ] The tile is too small
> Walk around the tile: opposite sides cancel, so the total is zero.

What do you get if you glue opposite sides of a tile together?
- [ ] A ball
- [x] A ring
> First a tube, then the two ends of the tube meet.
:::

::: recap
Functions that repeat in two directions need poles. They live on a ring, and this ring is an elliptic curve.
:::
