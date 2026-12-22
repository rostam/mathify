---
title: Shapes in layers
part: 4
blurb: Fibre bundles, and a chain of groups that computes one from the others.
---
A cylinder is a circle with a line standing on every point. A Möbius band is also a circle with a line on every point, but with a twist on the way round. Both are {g:fibre bundles}. There is a *base* (the circle), and over each point of it stands a copy of the *fibre* (the line).

Locally there is nothing to see: every short piece looks like plain layers. The interest lies in how the layers are joined up {g:globally}.

You already know several.

- The spiral staircase: dots over a circle (lesson 9).
- The Hopf fibration: circles over a sphere, making a 3-sphere (lesson 25).
- Rotations: circles over a sphere. First say where the north pole goes, and then how far to spin.

## One chain for all three

Suppose you know the {a:homotopy groups} of two of the three: fibre, whole and base. Can you find those of the third?

::: demo exact
Choose a bundle. Each row lists homotopy groups of size 1, 2 and 3.
:::

::: theorem The long exact sequence of a fibration
The {a:homotopy groups} of the {g:fibre}, the {g:whole} and the {g:base} form one endless {a:exact chain}: fibre, whole, base, then fibre again {a:one size lower}, and so on.
:::

"Exact" means perfect accounting, as in lesson 17: whatever arrives at a group from the left is exactly what disappears on the right.

## The step down

The surprising link is the one from the base back to the fibre, one size lower. For the staircase it is easy to see. Take a loop in the circle. Follow it upstairs. It does not close up, but ends on another floor. So a loop, of size 1, has given a point in the fibre, of size 0. Once again this is lesson 9.

For the Hopf fibration, use the chain in size 3. The circle has no homotopy above size 1, so it contributes nothing. So the 3-sphere and the 2-sphere must have {a:equal} groups in size 3 and in every size above. The 3-sphere has ℤ in size 3. Therefore so does the 2-sphere. We have found Hopf's result without any linking circles.

::: precise
For a fibration $F → E → B$ there is a long exact sequence $… → π_n(F) → π_n(E) → π_n(B) → π_{n-1}(F) → …$ For homology there is no such simple sequence, and one needs the spectral sequence of lesson 32.
:::

::: quiz
What is the fibre of the spiral staircase over the circle?
- [ ] A line
- [x] A row of separate dots, one for each floor
> Above one point of the circle there is one step on every floor.

Why do the 2-sphere and the 3-sphere have the same homotopy groups from size 3 on?
- [x] The circle between them has none in those sizes
- [ ] They are the same shape
> In the chain, zeros on both sides force the two groups to be equal.
:::

::: recap
A bundle is a shape in layers. Its homotopy groups and those of its base and fibre are tied together in one exact chain.
:::
