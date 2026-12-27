---
title: The shape of the space
part: 5
blurb: Most knots carry a geometry within them, and with it a volume.
---
In the 1970s William Thurston asked an unusual question. The space around a knot is just a flexible something. Does it perhaps have a *preferred shape*, as a soap bubble prefers to be round?

::: demo kt-volume
Go through the knots. Each bar is the volume of the space around it.
:::

He found that there are three kinds of knots:

- {g:Torus knots}, which lie on a ring (lesson 11).
- {g:Satellites}: a knot in which a second one runs inside a thick tube. Sums belong here too.
- *All others*. The space around them has a geometry curved like a saddle everywhere. It is called {a:hyperbolic}.

::: theorem Thurston’s Theorem for Knots (around 1980)
Every {g:knot} other than the plain ring is a {g:torus knot}, a {g:satellite}, or its surrounding space has a {a:hyperbolic geometry}. This geometry is {a:unique}.
:::

That it is unique is a present (Mostow and Prasad proved it). For then everything you can *measure* belongs to the knot: lengths, angles, and above all the {a:volume}. The figure-eight knot has the smallest of all, {a:2.0299}. The space is infinitely wide near the string, and its volume is finite all the same.

Of the first 1.7 million knots all but 32 are hyperbolic. So one might think that this is true of nearly all knots. Surprisingly it is not: Yury Belousov and Andrei Malyutin showed in 2019 that among all prime knots, sorted by crossing number, the share of hyperbolic ones does *not* approach 100 percent.

## The volume conjecture

In 1997 Rinat Kashaev discovered something mysterious. If you take the Jones polynomials of a knot with ever more strands and insert certain values, they grow, and the speed seems to be the {a:volume}. Why should counting loops know about geometry? For the figure-eight knot it is proved, and in general open.

::: precise
$2π lim log|J_N(K; e^{2πi/N})|/N = vol(S^3 - K)$ is the volume conjecture (Kashaev; Murakami and Murakami). For hyperbolic knots it is open. A preprint of November 2026 (arXiv 2611.09063) gives cabled knots for which the version for *all* knots fails. $vol(4_1) = 2.02988…$ is the minimum (Cao and Meyerhoff, 2001).
:::

::: quiz
What is special about the hyperbolic geometry of a knot?
- [x] It is unique, so its volume belongs to the knot
- [ ] It exists for torus knots only
> Torus knots are precisely the ones that do not have it.

Which knot has the smallest volume?
- [ ] The trefoil
- [x] The figure-eight knot
> The trefoil is a torus knot and has no hyperbolic volume.
:::

::: recap
The space around most small knots has a unique geometry with a volume. Whether the Jones polynomials know this volume is an open question.
:::
