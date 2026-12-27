---
title: Adding knots
part: 1
blurb: One after another in the same string, and why nothing ever cancels.
---
Tie a knot into a string, and then a second one beside it. Then join the ends. That is how to *add* two knots.

::: demo kt-sum
Choose two knots. They are tied into the same string.
:::

The order does not matter. For you can make the first knot very small and slide it along the string through the second one. The plain ring behaves like zero: adding it changes nothing.

Now a natural question arises. With numbers, 5 and −5 cancel each other. Is there an *anti-knot* that, tied next to a trefoil, undoes it? Many people first believe there is: simply the mirror image.

::: theorem Nothing cancels (Schubert, 1949)
If the sum of two {g:knots} is a {g:plain ring}, then {a:both were plain rings}. And every knot can be taken apart into {g:prime knots} in {a:exactly one way}.
:::

That resembles the whole numbers: each is a product of prime numbers, in just one way. That is why only {g:prime knots} are in the table.

Here is a daring proof that nothing cancels. Suppose $A$ and $B$ cancel. Tie infinitely many of them in a row, ever smaller: $A + B + A + B + …$ Grouped as $(A + B) + (A + B) + …$ it is a plain string. Grouped as $A + (B + A) + (B + A) + …$ it is just $A$. So $A$ is a plain ring! For numbers this trick is forbidden. For knots, which can shrink to a point, it can be made watertight. A proof with surfaces follows in lesson 14.

::: precise
The connected sum $K_1 # K_2$ makes oriented knots into a commutative monoid with unique factorization. The infinite argument is the Mazur swindle; it yields a homeomorphism that is wild at one point, and Schubert’s proof uses the genus instead.
:::

::: quiz
What role does the plain ring play in adding?
- [x] That of zero
- [ ] That of an anti-knot
> Adding it changes nothing.

Can the mirror image undo a trefoil?
- [ ] Yes
- [x] No, no knot can
> The sum of a trefoil and its mirror image is the reef knot, and it holds.
:::

::: recap
Knots can be added, and never cancel each other. Every knot consists of prime knots in one single way.
:::
