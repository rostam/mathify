---
title: Spheres in every dimension
part: 10
blurb: How to see what you cannot see.
---
A circle is a sphere of dimension 1: whoever lives on it can only move forwards and backwards. The surface of a ball is a sphere of dimension 2. And a sphere of dimension 3 or 4? You cannot draw it. But you can **slice** it.

::: demo px-slices
Choose a sphere and move the slice through it.
:::

If you slice a circle, you get two points that move apart and come together again. If you slice a ball's surface, you get circles that grow and shrink. If you slice a **3-sphere**, you get ball surfaces that grow from a point and shrink again. And a 4-sphere is sliced into 3-spheres.

::: theorem The rule for spheres
The {g:sphere} of dimension $n$ consists of all points at distance 1 from the centre in a space with {a:$n + 1$} directions. Each slice of it is a sphere of dimension $n - 1$.
:::

Spheres are the simplest closed shapes there are. They have no edge, no holes and no end. So you might think that everything about them is known. That is not true, and dimension **four** is the strangest of all.

::: precise
$S^n$ is the set of $x$ in $ℝ^{n+1}$ with $|x| = 1$. The slice at height $t$ is a sphere $S^{n-1}$ of radius $√(1 - t^2)$.
:::

::: quiz
What do you see when you slice a 3-sphere?
- [x] The surface of a ball that grows and shrinks
- [ ] Two points
> Each slice has one dimension less.

What dimension does the surface of the earth have?
- [x] 2
- [ ] 3
> You can go north or south, and east or west.
:::

::: recap
You can understand spheres of higher dimension through their slices. Each slice is a sphere with one dimension less.
:::
