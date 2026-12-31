---
title: No summits
part: 4
blurb: A landscape in which nobody ever stands on top.
---
Imagine a landscape over the plane. Above every point the ground is as high as the {a:length} of the function value there. What do such landscapes look like?

::: demo ca-peaks
Turn the picture. Where is the highest point?
:::

::: theorem The Maximum Principle
The {g:landscape} of a holomorphic function has {a:no summit}. In every region the {a:largest value} lies {g:on the edge}.
:::

The proof takes two lines. By lesson 14 the value in the middle of a small circle is the *average* of the values on it. An average is never larger than all the numbers that go into it. So somewhere on the circle the ground is at least as high as in the middle.

Hollows exist, but only where the function is {a:zero}. There the ground touches sea level. Everywhere else you find slopes and mountain passes, where it goes up in two directions and down in two others.

## The path over the pass

Passes are useful. Suppose an integral leads from one valley to another. By Cauchy you may choose the way. Then take the one across the {g:lowest pass}, straight up and straight down again. Almost the whole sum then comes from the short stretch around the top. This is the *method of steepest descent*. It gives excellent estimates for sums in physics, for the number of partitions, and for rainbows.

## Where the edge is enough

Engineers like the principle because it saves work. To know that a value is nowhere too large, you only have to check the edge. In control engineering, where it must be certain that a system does not begin to swing, one makes use of exactly this.

::: precise
If $f$ is holomorphic and nonconstant on a connected open set, $|f|$ has no local maximum there, and any local minimum of $|f|$ is a zero. More strongly, $f$ is an open map: images of open sets are open.
:::

::: quiz
Where can the landscape touch its lowest level inside a region?
- [x] Only at a zero
- [ ] Nowhere
> Take 1 divided by the function: a hollow would become a summit. Only if the value is zero is this not possible.

Why is there no summit?
- [ ] The ground is too steep
- [x] Each value is an average of the values around it
> An average cannot exceed everything it is made of.
:::

::: recap
The size of a holomorphic function has no summit inside a region. Its maximum always lies on the edge.
:::
