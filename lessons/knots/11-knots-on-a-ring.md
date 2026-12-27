---
title: Knots on a ring
part: 2
blurb: Wind a string evenly around a doughnut, and a whole family is understood.
---
Wind a string around a ring: {a:$p$} times through the hole and at the same time {a:$q$} times around. When you are back at the start, join the ends. That gives a {g:torus knot}.

::: demo kt-torus
Choose the two numbers. When does a single string arise, and when several?
:::

If the two numbers have a common divisor, several strings arise. Otherwise it is one knot. The numbers 2 and 3 give the trefoil, 2 and 5 the star.

::: theorem The torus knots
Let {a:$p$ and $q$} be greater than 1 and without a common divisor. Then {g:T(p, q)} is really knotted. T(p, q) and T(q, p) are {g:the same} knot, and otherwise {a:different numbers give different knots}.
:::

Why is T(2, 3) the same as T(3, 2)? The space outside a ring looks, in the closed three-dimensional space, just like the inside. “Through” and “around” can exchange roles.

About torus knots everything is known. Crossings: the smaller of $p(q - 1)$ and $q(p - 1)$. Crossing changes to the plain ring: $(p - 1)(q - 1)/2$. This last formula looks harmless. But its proof took until 1993 and needed methods from physics, as lesson 27 tells.

Torus knots also occur in unexpected places. If you look at the equation $x^p = y^q$ with complex numbers and cut out a tiny sphere around the origin, then the sphere meets the curve in the torus knot. So every sharp point of a curve hides a knot! And in the famous Lorenz model of the weather, paths that close up are always knots of a similar kind.

::: precise
$c(T(p, q)) = min(p(q - 1), q(p - 1))$ (Murasugi, 1991). The knot group is $⟨x, y | x^p = y^q⟩$. The link of the singularity $x^p = y^q$ at 0 in $ℂ^2$ is $T(p, q)$ (Brauner, 1928).
:::

::: quiz
What arises for the numbers 4 and 6?
- [ ] One knot
- [x] Two strings
> 2 divides both numbers.

Which torus knot is the trefoil?
- [x] T(2, 3)
- [ ] T(3, 3)
> With 3 and 3 there would be three rings.
:::

::: recap
Torus knots lie on the surface of a ring and are described by two numbers. They are the best understood knots.
:::
