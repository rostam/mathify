---
title: Unwinding a shape
part: 2
blurb: Covering spaces: the staircase that remembers every lap.
---
On a running track you pass the same spot again and again. Looking at your position, nobody can tell whether you have done one lap or ten. Now imagine that the track is a {g:spiral staircase} seen from above.

::: demo helix
Walk on the circle and watch your twin on the staircase.
:::

The staircase looks like the circle near every point, but it has been unwound. It is called a {g:covering space}. Every step on the circle has exactly one matching step on the staircase, once you know on which floor you are.

This is how one proves that the circle's group is the whole numbers. A loop on the circle becomes a climb. The floor where you end up is a {a:whole number}, and sliding the loop cannot change it.

## The fully unwound version

Most shapes can be unwound until no loops are left. The result is called the {g:universal cover}.

- The circle unwinds to a line.
- The doughnut unwinds to a flat plane, tiled with copies of its square. It is the video game of lesson 4, with all the copies laid side by side.
- The figure eight unwinds to an endless tree that branches at every step.

::: theorem The Galois correspondence for coverings
For a reasonable connected {g:shape}, the {g:coverings} in one piece match the {a:subgroups} of its fundamental group. The more loops you unwind, the smaller the subgroup.
:::

So a list of geometric objects equals a list of algebraic ones. Évariste Galois found the same pattern for equations in 1830. [Lesson 27 of the geometry course](27-coverings-and-galois.html) shows that this is no accident.

## A result for free

Any covering of a figure eight is again a network of points and lines. Every network's group is "free", like that of the figure eight. So *every subgroup of a free group is free*. As pure algebra this is laborious. With pictures it takes three sentences.

::: precise
Let $X$ be path-connected, locally path-connected and semilocally simply connected. Isomorphism classes of pointed connected coverings correspond to subgroups of $π_1(X)$. The universal cover corresponds to the trivial subgroup, and $π_1(X)$ acts on it.
:::

::: quiz
You walk 3 laps on the circle. Where is your twin?
- [x] 3 floors up, above the starting point
- [ ] Back at the start
> The staircase counts laps.

What does the doughnut look like when fully unwound?
- [ ] A bigger doughnut
- [x] An endless flat plane
> Its square repeats in both directions for ever.
:::

::: recap
A covering is a partly unwound copy of a shape. The possible coverings are listed by the subgroups of the fundamental group.
:::
