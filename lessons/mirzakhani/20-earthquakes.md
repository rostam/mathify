---
title: Earthquakes
part: 5
blurb: Cut along a loop, slide, and glue again.
---
In a real earthquake two sides of a crack slide past each other. Thurston took the word for surfaces: cut along a {g:simple tight loop}, slide one side by a distance $t$, and glue again. It is the twist of lesson 7, but now as a *movement* that goes on and on.

::: demo quake
Let the earthquake run. The curves show the lengths of three loops that cross the crack.
:::

You can also use many cracks at once, or even a {g:lamination}, a crack made of infinitely many lines that run side by side and never cross.

::: theorem Thurston’s Earthquake Theorem
From {g:any shape} of a surface you get to {g:any other} by {a:exactly one} {g:earthquake to the left}.
:::

::: theorem Kerckhoff’s Theorem (1983)
During an earthquake, the {a:length} of every {g:loop} is a {a:curve bent upwards}: it falls, then rises, and has {a:at most one lowest point}.
:::

Steven Kerckhoff used this to answer a question that had been open for about fifty years, the Nielsen realization problem: every finite group of renamings of a surface is the symmetry group of some shape.

## An unruly motion

Earthquakes come from pure geometry. They have nothing to do with straight lines or formulas in any obvious way. So at first nobody knew what happens if you let one run *forever*. Does the shape return? Does it wander everywhere? In the next lesson Mirzakhani finds the answer, by looking for a twin.

::: precise
The earthquake flow along a measured lamination $λ$ is the Hamiltonian flow of the length function $ℓ_λ$ for the Weil–Petersson form. For a simple closed curve it is the Fenchel–Nielsen twist (Wolpert). Lengths are convex along earthquake paths.
:::

::: quiz
What does an earthquake do along a simple loop?
- [x] It slides one side against the other
- [ ] It tears the surface apart
> After sliding, the sides are glued again.

How does the length of a crossing loop change during an earthquake?
- [x] It has at most one lowest point and rises on both sides of it
- [ ] It goes up and down like a wave
> That is Kerckhoff's theorem.
:::

::: recap
An earthquake cuts, slides and glues. It connects any two shapes, and all lengths behave in an orderly way.
:::
