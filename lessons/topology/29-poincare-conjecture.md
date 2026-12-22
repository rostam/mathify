---
title: The Poincaré conjecture
part: 4
blurb: A century-old question about the sphere, and the man who turned down a million.
---
Suppose you live on a surface and cannot see it from outside. You lay out a rope in a huge loop and pull it in. If this works for *every* loop, then your world is a sphere. That follows from the list in lesson 5.

In 1904 Henri Poincaré asked about one dimension more. Suppose a closed {g:three-dimensional world} has no loop that gets stuck. Must it be the {g:three-dimensional sphere}?

::: theorem The Poincaré Conjecture (Perelman, 2003)
Every closed {g:three-dimensional manifold} on which {a:every loop can be pulled in} is a {g:sphere}.
:::

Poincaré had learned to be careful. A few years earlier he had claimed that homology alone was enough. Then he found a counterexample himself: a world with exactly the homology of a sphere, but with stuck loops.

## The strange order of proof

It turned out that high dimensions are *easier*, because there is more room to move things out of each other's way.

- Dimension 5 and above: Stephen Smale, 1961
- Dimension 4: Michael Freedman, 1982
- Dimension 3: open for 99 years

All three solutions were honoured with a Fields Medal.

## Ironing out the world

Richard Hamilton suggested a method in 1982. Give the world a shape with bumps and dents, and let it change as heat does: heat flows from hot to cold until all is even. In the same way, let {g:curvature} even itself out. This is called *Ricci flow*. Here is a similar flow for loops in the plane.

::: demo flow
Let time run and watch the bumps disappear.
:::

If every loop can be pulled in, the hope is that the world becomes perfectly round, and then it was a sphere all along.

But in three dimensions thin necks can form and pinch off before the flow has finished. Hamilton was stuck there. In 2002 and 2003, Grigori Perelman put three papers on the internet. He found a quantity that only ever grows, like entropy in physics. With it he showed that the necks are under control. You can cut them, cap the ends, and carry on.

His proof gave even more: Thurston's complete picture of all three-dimensional worlds.

Perelman was awarded the Fields Medal and a prize of one million dollars. He declined both.

::: precise
Every closed simply connected 3-manifold is homeomorphic (and hence diffeomorphic) to $S^3$. In dimension $n$: a closed manifold homotopy equivalent to $S^n$ is homeomorphic to $S^n$.
:::

::: quiz
Is it enough to know that a three-dimensional world has the homology of a sphere?
- [ ] Yes
- [x] No, Poincaré found a counterexample
> It can still have loops that get stuck. Homology forgets the order of loops.

Why is dimension 3 harder than dimension 5?
- [x] There is less room to move things past each other
- [ ] There are more shapes in dimension 3
> In high dimensions, unwanted crossings can be pushed apart.
:::

::: recap
If all loops can be pulled in, a closed three-dimensional world is a sphere. The proof lets the world iron itself smooth.
:::
