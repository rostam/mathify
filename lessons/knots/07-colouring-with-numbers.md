---
title: Colouring with numbers
part: 2
blurb: The first invariant that proves a knot is a knot.
---
The [course on topology](topology-11-knots.html) proves with three crayons that the trefoil is knotted. The figure-eight knot escapes this test. So we take more colours, and number them.

Write a number on each {g:strand}, from one gap to the next. The rule at each crossing:

- **twice the upper number = sum of the two lower numbers.**

We count as on a clock. With 5 colours, 0, 1, 2, 3, 4 is followed by 0 again.

::: demo kt-colour
Tap the numbers until the rule holds everywhere. Which clock fits which knot?
:::

All numbers equal always works, but is worthless. The question is whether there is another solution.

::: theorem Fox’s Colourings
None of the three moves changes whether a {g:knot} can be coloured {a:with different numbers} on a clock with {a:$p$} hours. The {g:plain ring} never can. So every knot that can is {g:really knotted}.
:::

The trefoil works on the clock with 3 hours, the figure-eight with 5, the knot 5₂ with 7. So these three knots are different from each other and from the ring! That is our first real proof.

Which clocks fit can be read off from one single number, the {a:determinant} or colour number of the knot. You get it by solving equations. For 7₄ it is 15, so the clocks with 3 and with 5 hours fit.

The method has gaps. There are knots with colour number 1 that are knotted all the same. The mightiest example is Conway’s knot, which you will meet in lesson 26.

::: precise
For an odd prime $p$, $p$-colourings are solutions of $2x_{over} = x_a + x_b$ mod $p$ at every crossing. Nontrivial ones exist if and only if $p$ divides $det(K) = |Δ(-1)|$. They correspond to homomorphisms from the knot group onto the dihedral group of order $2p$.
:::

::: quiz
Why does a colouring with equal numbers everywhere prove nothing?
- [x] It exists for every knot, even for the plain ring
- [ ] It breaks the rule
> 2a = a + a is always true.

The colour number of a knot is 9. Which clock fits?
- [x] The one with 3 hours
- [ ] The one with 5 hours
> 3 divides 9, and 5 does not.
:::

::: recap
Numbers on the strands with a simple rule give a first proof: trefoil, figure-eight and ring are three different knots.
:::
