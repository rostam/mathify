---
title: Smooth points and sharp points
part: 4
blurb: What a microscope reveals about a corner.
---
The Earth is round, but your street looks flat. Zoom in far enough on a smooth curve and it looks like a straight line. At special points, that never happens.

::: demo zoom
Choose a point and turn up the magnification.
:::

A point is {g:smooth} if the shape looks flat there under the microscope. Otherwise it is {g:singular}. The two most common singular points on curves are the *node*, where a curve crosses itself, and the *cusp*, where it comes to a sharp tip.

You have seen cusps. When light shines into a coffee cup, the bright curve on the surface has one.

## Finding them without a microscope

Very close to the point where $x$ and $y$ are both zero, small numbers get tiny when multiplied. If $x$ is 0.01 then $x^2$ is 0.0001. So near that point only the degree 1 pieces matter.

- $y = x^2 + 3x$ has degree 1 pieces: $y = 3x$. Under the microscope it is that line. Smooth.
- $y^2 = x^3 + x^2$ has no degree 1 pieces at all. There is no line to settle down to. Singular.

This test, applied at any point, is called the {a:Jacobian criterion}. It turns "is there a sharp point?" into a calculation.

::: theorem Sharp points are rare
On every irreducible {g:variety} over the complex numbers, {g:almost every point is smooth}. The singular points form a smaller shape of lower dimension.
:::

So a curve has only finitely many singular points, and a surface can have at most points and curves of them. You will never meet a curve that is sharp everywhere.

## Why it is true

Being singular means passing extra equations, namely that all the degree 1 pieces vanish. Extra equations cut out something smaller, unless they are wasted. A short argument shows that they cannot be wasted everywhere.

::: precise
A point $p$ on the plane curve $f = 0$ is singular when both partial derivatives of $f$ vanish at $p$. In general, $p$ is smooth when the matrix of partial derivatives of generators of the ideal has rank $n - dim V$ at $p$.
:::

::: quiz
Is $y^2 = x^3$ smooth at the point 0, 0?
- [ ] Yes
- [x] No
> It has no degree 1 pieces. This is the cusp.

Can a curve have infinitely many singular points?
- [ ] Yes, if its degree is high enough
- [x] No, only finitely many
> They form a shape of lower dimension than the curve. Dimension 0 means finitely many points.
:::

::: recap
Smooth means flat under the microscope. Singular points are rare exceptions, and algebra can find them all.
:::
