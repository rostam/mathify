---
title: Two ways to bend
part: 2
blurb: Euler’s discovery that two directions tell you everything.
---
Stand on the side of a large pipe. Along the pipe the ground is straight. Across it, the ground curves down. So "how bent is it here?" has no single answer. It depends on the *direction*.

Pick a direction and slice the surface straight down along it. The cut is a curve, and lesson 1 tells us how to measure it. Bending up counts as plus, bending down as minus.

::: demo principal
Turn the direction of the slice and watch its curvature.
:::

There are endlessly many directions, so you might expect chaos. In 1760 Leonhard Euler found perfect order.

::: theorem Euler’s Theorem on Curvature
At each point of a smooth {g:surface}, the directions of {a:most} and {a:least} bending are at {g:right angles}. If their curvatures are $a$ and $b$, a slice at angle $θ$ to the first has curvature {a:$a cos^2θ + b sin^2θ$}.
:::

So two numbers are enough. They are called the {a:principal curvatures}, and they fix all the others.

## Examples

- On a ball of radius $r$ every direction bends the same, so both numbers are $1/r$ in size.
- On a pipe of radius $r$ they are $1/r$ and 0.
- On a saddle one is positive and one is negative. You go up towards the head of the horse, and down on the sides.

## Why it is true

Very close to the point, the gap between surface and tangent plane is like a simple bowl or saddle, a shape of degree 2. Such a shape always has two axes of symmetry at right angles. Those are the two directions.

::: precise
The principal curvatures are the eigenvalues of the shape operator $-dN$ on the tangent plane, where $N$ is the unit normal. It is symmetric, so its eigenvectors are orthogonal.
:::

::: quiz
What are the principal curvatures of a flat sheet?
- [x] 0 and 0
- [ ] 1 and 0
> Every slice is a straight line.

On some surface the two principal curvatures are equal at a point. What follows?
- [x] Every direction bends by the same amount there
- [ ] The surface is flat there
> The formula gives the same number for every angle. All points of a ball are like that.
:::

::: recap
At each point there are two main directions, at right angles. Their two curvatures tell you every other.
:::
