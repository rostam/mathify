---
title: Counting holes
part: 4
blurb: Behind every curve is a surface like a doughnut, and its holes decide everything.
---
We have been drawing {g:curves} using ordinary numbers. What does a curve look like when complex numbers are included?

A complex number needs two directions (lesson 5), so a complex line is really a flat *sheet*. A complex curve is a surface. Add the points at infinity and the surface closes up, with no edges.

A line closes up into a {g:sphere}. A smooth cubic closes up into the surface of a {g:doughnut}.

::: demo genus
Turn up the degree and count the holes.
:::

The number of holes is called the {g:genus}. It does not change when you stretch or bend the surface, which is why people joke that a topologist cannot tell a coffee mug from a doughnut. Each has one hole.

::: theorem The Degree–Genus Formula
A smooth plane {g:curve} of degree $d$ has {a:$(d - 1)(d - 2)/2$} holes.
:::

Read that again. The left side is about the stretchy shape of a surface. The right side is schoolroom arithmetic with the degree of an equation.

## Why it is true

Use the same trick as for Bézout. Start with $d$ separate lines. Each one is a sphere, and each pair touches at one point. For $d = 3$ that is three spheres, each touching the other two, like three balls in a ring.

Now nudge the equation. Every touching point opens into a small tube. For $d = 3$ the three balls become a ring with one hole. For any $d$ there are $d(d - 1)/2$ tubes. The first $d - 1$ are needed to connect the balls, and each extra tube makes a new hole. Subtract, and the formula appears.

## What genus decides

- **Genus 0**: sphere. A dial exists.
- **Genus 1**: doughnut. No dial, but the points can be added like numbers (next lesson).
- **Genus 2 or more**: only finitely many fraction points (lesson 22).

Notice that some numbers never appear. No smooth plane curve has genus 2. Curves of genus 2 exist, but they need more room than a plane, or a singular point.

::: precise
The points of a smooth projective complex curve form a compact Riemann surface. For a plane curve of degree $d$ with only $n$ nodes, the genus of its resolution is $(d - 1)(d - 2)/2 - n$.
:::

::: quiz
How many holes does a smooth curve of degree 5 have?
- [ ] 5
- [x] 6
- [ ] 10
> 4 × 3 ÷ 2 = 6.

Why did the smooth cubic have no dial?
- [ ] Its degree is an odd number
- [x] A dial would match it with a sphere, but it is a doughnut
> A curve with a dial has genus 0. The smooth cubic has genus 1.
:::

::: recap
A complex curve is a surface with holes. The number of holes is the genus, and it governs how the curve behaves.
:::
