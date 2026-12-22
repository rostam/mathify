---
title: Sliding ropes
part: 2
blurb: Homotopy: when is one path as good as another?
---
We now have invariants for surfaces. For more complicated {g:shapes} we need a stronger tool, and it comes from a simple question. If you walk from one place to another in two different ways, are the two ways *really* different?

::: demo rope
Pull the rope from the upper path to the lower one.
:::

If the ground between the two paths is solid, one can slide to the other. If there is a hole in the way, it cannot. So sliding ropes detect {g:holes}, without ever looking at them.

Such a sliding is called a {g:homotopy}. Two paths are *homotopic* if one can slide to the other while its ends stay fixed.

## Loops

It is best to use {g:loops}: ropes that start and end at the same place. A loop that can be pulled in completely is like no loop at all.

- On a sphere, every loop can be pulled in. Try it with a rubber band on an orange: it always slips off.
- On a doughnut, a loop through the hole is stuck.

A shape in one piece on which every loop can be pulled in is called {g:simply connected}.

## Squashing shapes

The same idea works for whole shapes. A thick ring can be thinned until it is a circle. A solid ball can be shrunk to a point. This is more generous than stretching rubber, because parts may be squashed flat. We say the two shapes have the same {g:homotopy type}.

::: theorem Squashing keeps the holes
If one {g:shape} can be squashed onto another by a homotopy, then every {a:invariant} in the rest of this course is {a:the same} for both.
:::

So before calculating, simplify. A coffee mug, a doughnut of solid dough and a thin circle are all the same for our purposes.

::: precise
A homotopy between maps $f, g$ from $X$ to $Y$ is a continuous map from $X × [0, 1]$ to $Y$ that restricts to $f$ and $g$ at the ends. Spaces are homotopy equivalent if there are maps both ways whose composites are homotopic to the identity.
:::

::: quiz
Which shape is simply connected?
- [ ] A ring
- [x] A sphere
- [ ] A doughnut
> Every loop on a sphere can be pulled in to a point.

To what can a solid ball be squashed?
- [x] A single point
- [ ] A circle
> Pull every point straight to the centre. A ball has no holes at all.
:::

::: recap
Homotopy means sliding without cutting. A loop that gets stuck has found a hole.
:::
