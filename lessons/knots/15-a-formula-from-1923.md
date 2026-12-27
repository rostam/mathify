---
title: A formula from 1923
part: 3
blurb: The Alexander polynomial, and what it reveals.
---
In 1923 James Alexander had the idea of assigning a whole *formula* to a knot instead of a number. It took sixty years until something better was found.

::: demo kt-alex
Go through the knots. Compare the formulas and the bars.
:::

How do you get it? Remember the colouring: twice the upper number is the sum of the two lower ones. Now mix the numbers *unevenly*, with a weight {a:$t$}:

- **out = $t$ × in + $(1 - t)$ × above.**

For $t = -1$ this is precisely the old rule. The question of when there is a solution with different numbers leads to an equation in $t$. Its left side is the {a:Alexander polynomial}.

::: theorem Alexander’s Polynomial (1923)
The {a:Alexander polynomial} depends only on the {g:knot}. Its {a:highest exponent} is never greater than the {g:genus}.
:::

So the formula tells two things. If it is different, so are the knots. And it gives a lower limit for the handles: the star 7₁ has the highest exponent 3, so no surface with fewer than 3 handles will do.

You can also read the formula from Seifert’s surface: count how the round trips on the surface are linked with each other if you lift one of them slightly.

Its limits: it does not see any difference between a knot and its mirror image. And there are real knots whose formula is just {a:1}, as for a plain ring. The smallest ones have eleven crossings. Among them is Conway’s knot.

::: precise
With a Seifert matrix $V$: $Δ(t) = det(t^{1/2}V - t^{-1/2}V^T)$. It satisfies $Δ(1) = 1$ and $Δ(t) = Δ(1/t)$, and every such Laurent polynomial occurs. Conway’s skein relation: $Δ(L_+) - Δ(L_-) = (t^{1/2} - t^{-1/2})Δ(L_0)$.
:::

::: quiz
What does the highest exponent reveal?
- [x] A lower limit for the number of handles
- [ ] The number of crossings
> The genus can be larger than the exponent, but never smaller.

What can the Alexander polynomial not do?
- [ ] Distinguish trefoil and figure-eight
- [x] Distinguish a knot from its mirror image
> For that you need the Jones polynomial, for example.
:::

::: recap
The Alexander polynomial is a formula for each knot. It limits the number of handles, but is blind to mirror images.
:::
