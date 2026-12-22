---
title: The camel and the needle
part: 6
blurb: The geometry of motion, which measures area and not length.
---
To predict how a pendulum will move, you need two facts: where it is and how fast it is going. Put them on two axes. Every state of the pendulum is a {g:point} in this picture, and as time passes the point moves.

Now take not one state but a whole patch of nearby ones.

::: demo phase
Let time run. The patch is stretched and bent. What stays the same?
:::

::: theorem Liouville’s Theorem
As a system without friction moves, a patch of states may change its {g:shape} in any way, but {a:never its volume}.
:::

In the picture of the pendulum that means area. In general, positions and speeds come in pairs, and the geometry measures the {a:area} in each pair. It is called {g:symplectic geometry}. It has no lengths and no angles, only areas.

## No bumps, no curvature

::: theorem Darboux’s Theorem
Close up, {g:all symplectic worlds} of the same dimension look {a:exactly alike}. There is no such thing as local curvature.
:::

So in contrast to everything so far, there is nothing to discover locally. All the interest is global. For a long time people wondered whether there was more to it than volume.

::: theorem Gromov’s Non-Squeezing Theorem (1985)
A {g:ball} in a symplectic world {a:cannot be pushed} into a {g:tube} around one position–speed pair if the tube is {a:thinner than the ball}, even if there is plenty of volume.
:::

People call it the *symplectic camel*: it cannot pass through the eye of the needle. Volume would allow it, since the ball could become long and thin. The geometry of motion forbids it. It is a relative of the uncertainty principle in quantum physics: you cannot squeeze position and speed together at will.

Planners of space missions use this geometry. Computer methods that respect it keep the paths of planets correct over millions of years.

::: precise
A symplectic form $ω$ is a closed non-degenerate 2-form. The flow of a Hamiltonian $H$ preserves $ω$. The ball $B(r)$ embeds symplectically in $B^2(R) × ℝ^{2n-2}$ only if $r ≤ R$.
:::

::: quiz
What stays the same when a patch of states moves?
- [ ] Its outline
- [x] Its area
> The shape may become a long thread, but it always covers the same area.

Why is there no "symplectic curvature"?
- [x] All small pieces look alike
- [ ] Nobody has looked for it
> Darboux's theorem says so. The differences are only global.
:::

::: recap
The geometry of motion measures areas in place of lengths. Locally it is always the same, but globally it is surprisingly stiff.
:::
