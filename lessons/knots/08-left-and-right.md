---
title: Left and right
part: 2
blurb: There are two trefoils, and no one can turn one into the other.
---
Hold a trefoil in front of a mirror. On paper the mirror image has the same outline, only above and below are swapped at each crossing. Is it the same knot?

::: demo kt-mirror
Compare each knot with its mirror image. The formulas below come from lesson 18.
:::

For the figure-eight knot the answer is *yes*. With a little patience you can move the string so that it becomes its own mirror image. Try it with a real rope! Such knots are called {g:mirror-symmetric}. The knot 6₃ is another one.

For the trefoil you will not succeed. But is that a proof?

::: theorem The Two Trefoils (Dehn, 1914)
The {g:left-handed} and the {g:right-handed} {g:trefoil} are {a:two different knots}.
:::

The colouring from the last lesson does not help here, since both trefoils have the same ones. Max Dehn needed deep arguments about groups in 1914. Seventy years later Vaughan Jones found a formula that sees the difference *at a glance*. In it, mirroring simply swaps the signs of the exponents.

For chemists this is no game. Many molecules occur in a left-handed and a right-handed form, and one of them may be a remedy while the other does nothing. Knotted molecules also come in two hands.

Another symmetry is to follow the string in the other direction. For small knots this makes no difference. Only in 1963 did Hale Trotter find knots that change if you reverse the direction.

::: precise
A knot equivalent to its mirror image is called amphichiral (or achiral). $V(K^{mirror})(t) = V(K)(1/t)$. The simplest non-invertible knot is $8_{17}$. The simplest alternative proof for the trefoil uses the signature, which changes sign under mirroring: $σ = ∓2$.
:::

::: quiz
Which knot can be moved into its mirror image?
- [ ] The trefoil
- [x] The figure-eight knot
> The trefoil exists in a left and a right form.

What does mirroring do to the Jones polynomial?
- [x] The exponents change their signs
- [ ] Nothing
> That is why it can tell the two trefoils apart.
:::

::: recap
The trefoil has a left and a right form that are different. The figure-eight knot is its own mirror image.
:::
