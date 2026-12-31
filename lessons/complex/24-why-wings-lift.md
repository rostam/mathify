---
title: Why wings lift
part: 5
blurb: From a circle to a wing with one small formula.
---
How does air flow around a wing? In 1900 that was a burning question, and the shape is complicated. Around a {g:circle}, on the other hand, the flow is easy to calculate. Could one not bend the circle into a wing and take the flow along?

One can. A holomorphic map carries a flow to a flow, because both obey the same equation (lesson 23). And the right map is astonishingly short:

$$z + 1/z$$

::: demo ca-wing
Change the tilt. Then look at the circle behind it.
:::

It is named after Nikolai Zhukovsky, whose name is often written Joukowski, and who used it around 1910. If the circle passes through the point 1, a sharp edge arises there, because the derivative is zero at this point. The circle may lie a little off centre: that gives the wing its thickness and its curve.

::: theorem Kutta and Joukowski
The {g:lift of a wing} is {a:the density of the air times the speed times the circulation}. The {a:circulation} is an integral once around the wing.
:::

The {a:circulation} says how much the air circles around the wing in addition to flowing past. For a smooth flow it could have any value. But the air has to leave the sharp edge smoothly. That fixes the number, and with it the lift. In the end it is a residue!

## What the picture leaves out

The calculation pretends that air has no friction. So it finds lift but *no* drag, which every cyclist knows to be wrong. And if you tilt a real wing too far, the flow tears off and the lift collapses. The formula knows nothing of it. Up to about 10 or 15 degrees, however, it agrees well with measurements. With it, for the first time, wings could be designed at a desk.

::: precise
In a steady, incompressible, irrotational plane flow the complex velocity is holomorphic. Blasius’ formula and the residue theorem give the force per unit span $ρVΓ$, perpendicular to the stream. The Kutta condition fixes $Γ = 4πVR sin(α + β)$ for the Joukowski aerofoil.
:::

::: quiz
Why does the wing get a sharp edge?
- [ ] The circle has a corner
- [x] At the point 1 the derivative of the map is zero
> There angles are not kept but doubled. The smooth circle is folded into an edge.

What does the calculation leave out?
- [x] Friction
- [ ] The tilt
> So it cannot explain drag, or how the flow tears off.
:::

::: recap
A holomorphic map turns the simple flow around a circle into the flow around a wing. The lift comes from an integral around it.
:::
