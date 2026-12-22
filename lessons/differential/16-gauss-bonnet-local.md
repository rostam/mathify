---
title: Triangles with too much angle
part: 3
blurb: On a ball the angles add up to more than 180 degrees.
---
At school you learn that the angles of a triangle add up to 180 degrees. That is a fact about flat paper. On a ball, take a corner at the North Pole and two on the equator, a quarter turn apart. All three angles are 90 degrees. Together that is 270.

::: demo triangle
Let the triangle grow. How much angle is left over?
:::

A small triangle has almost exactly 180 degrees. The larger it is, the more is left over.

::: theorem Gauss’s Triangle Theorem
In a triangle made of {g:geodesics}, the {a:sum of the angles minus 180 degrees} equals the {a:total curvature} inside it.
:::

On a ball the difference is positive, on flat paper it is zero, and on a saddle it is negative: there, triangles are thin, and their angles add up to less than 180.

## Why it is true

Carry an arrow around the triangle. The sides are geodesics, so along each side the arrow keeps its angle to the path. Only at the corners does the path turn. Add up the turning, compare with a full turn, and what remains is exactly the turn of the arrow from the last lesson. That was the curvature inside.

## Could we live on a ball and not know?

Our own space has three dimensions, but the same test works. Legend has it that Gauss measured a large triangle between three mountains to see whether space is curved. He did measure the triangle, though probably for a survey. The idea was right and the triangle was far too small. Today astronomers do it with light that has travelled for more than 13 billion years. The result: as far as we can measure, space on the largest scale is flat, or very nearly so.

::: precise
For a geodesic triangle $T$ with angles $α$, $β$, $γ$: $α + β + γ - π = ∫_TK dA$. For a region with curved sides, add the integral of the geodesic curvature along them.
:::

::: quiz
Can a triangle on a ball have three right angles?
- [x] Yes
- [ ] No
> Pole, and two points on the equator a quarter turn apart.

A triangle in some world has angles adding up to 170 degrees. What do you know?
- [ ] Someone measured badly
- [x] The total curvature inside is negative
> It is what happens on a saddle.
:::

::: recap
The extra angle of a triangle is the curvature inside it. Triangles are instruments for measuring curvature.
:::
