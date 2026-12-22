---
title: Ironing out the wrinkles
part: 5
blurb: Let a shape smooth itself, and see what it really is.
---
Heat spreads. If one end of an iron bar is hot, the temperature evens out by itself. Could *curvature* even itself out in the same way?

Try it first with a curve. Let each point move inwards, faster where the curve bends more.

::: demo flow
Let time run. What becomes of the wild curve?
:::

::: theorem The Gage–Hamilton–Grayson Theorem (1986–87)
Every smooth closed {g:curve without crossings} in the plane becomes {a:rounder and rounder} under this flow. It never crosses itself, and in the end it shrinks to a {g:round point}.
:::

## The same for worlds

In 1982 Richard Hamilton wrote down such a rule for curved worlds, the {a:Ricci flow}. The ruler at each point shrinks where the Ricci curvature is positive and grows where it is negative. Bumps are smoothed and dents fill up.

::: theorem Hamilton’s Theorem (1982)
A closed {g:3-dimensional world} with {a:positive Ricci curvature} flows to {g:constant curvature}. If all its loops can be shrunk, it is a sphere.
:::

## The great obstacle

Without that condition, thin necks may form that pinch off in finite time. Hamilton hoped to cut the necks and carry on, but he could not control them.

Between 2002 and 2003 Grigori Perelman put three papers on the internet. He had found a quantity, similar to the *entropy* of physics, that can only go up during the flow. It shows that every pinching looks like one of a few standard shapes. So one can cut, cap and continue. In this way he proved the Poincaré conjecture and Thurston's great plan for all 3-dimensional worlds. The [topology course](topology-29-poincare-conjecture.html) tells this story from the other side.

Curve flows like the one above are used in medicine to remove noise from pictures and to find the outline of an organ.

::: precise
$∂g/∂t = -2$ Ric$(g)$. For curves: each point moves with velocity $κN$. The enclosed area then falls at the constant rate $2π$, whatever the curve.
:::

::: quiz
What happens to sharp bends in the curve flow?
- [x] They move fastest and disappear first
- [ ] They become sharper
> Speed equals curvature, just as heat flows fastest where the difference is largest.

What did Perelman's new quantity achieve?
- [ ] It made the computer faster
- [x] It controlled what can happen when a neck pinches
> With only a few possible shapes, the world can be cut and repaired.
:::

::: recap
Let curvature flow like heat, and a shape shows its true form. That is how the Poincaré conjecture was proved.
:::
