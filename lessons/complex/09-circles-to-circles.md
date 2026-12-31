---
title: Circles to circles
part: 2
blurb: Three points decide where the whole plane goes.
---
Among all holomorphic maps there is one especially elegant family. They are fractions of the simplest kind:

$$(az + b)/(cz + d)$$

They were studied by August Ferdinand Möbius, the man with the twisted band.

::: demo ca-mobius
Pull the three dots. The pink circle always runs through them.
:::

Whatever you do, circles and straight lines become circles and straight lines. Often a line even turns into a circle or the other way round. After lesson 5 this is no wonder: on the Riemann sphere, lines *are* circles.

::: theorem Möbius Maps
A {a:Möbius map} sends {g:circles and lines to circles and lines}. And it is fixed completely by {g:where three points go}.
:::

Every Möbius map is made of four simple steps: shift, turn, stretch, and the map {a:$1/z$}. For the first three the claim is clear. For $1/z$ it is seen on the ball, which is simply turned.

## The group of the ball

Do one Möbius map after another, and you get another one. Each can be undone. So they form a *group*. It is the group of *all* conformal maps of the whole ball onto itself. There are no others!

This group turns up in surprising places. It has three complex parameters, so six real ones: exactly as many as a spaceship has ways to change its motion, three turns and three directions of speed. Indeed, for someone who flies past at almost the speed of light, the starry sky is changed by a Möbius map. The stars crowd together ahead, and a round planet still looks round. Roger Penrose noticed this in 1959.

::: precise
The automorphism group of the Riemann sphere is $PSL_2(ℂ)$. It acts simply transitively on triples of distinct points and is isomorphic to the group of proper orthochronous Lorentz transformations. The cross-ratio $(z_1 - z_3)(z_2 - z_4)/((z_2 - z_3)(z_1 - z_4))$ is invariant.
:::

::: quiz
How many points must you fix to know a Möbius map?
- [ ] Two
- [x] Three
- [ ] Infinitely many
> Three points and their targets determine it, and any three different targets are possible.

What can a circle turn into?
- [ ] An ellipse
- [x] A straight line
> If the circle runs through the point that goes to ∞, it becomes a line.
:::

::: recap
Möbius maps send circles and lines to circles and lines. Three points decide everything.
:::
