---
title: The Hopf fibration
part: 4
blurb: A big sphere wrapped round a smaller one, in a way that cannot be undone.
---
A sphere of low dimension always slips off a bigger one. What about the other way round? Can a {g:bigger} sphere be wrapped round a {g:smaller} one so that it gets stuck?

Homology says no: an ordinary sphere has no holes of size 3. Everyone expected that every map from the three-dimensional sphere to the ordinary sphere could be shrunk. In 1931 Heinz Hopf found one that cannot.

::: demo hopf
Move the blue point on the small sphere. Watch its circle.
:::

## What you are looking at

The {g:three-dimensional sphere} is all of ordinary space with one extra point at infinity, just as the ordinary sphere is a flat plane with one extra point.

Hopf filled this whole space with circles. No two touch, and every point lies on one of them. (One of the circles passes through infinity, so it looks like a straight line.) There is exactly {a:one circle for each point} of the ordinary sphere. Sending each circle to its point is the {g:Hopf map}.

::: theorem Hopf’s Theorem (1931)
Any two of these {g:circles are linked} once. So the Hopf map {a:cannot be shrunk} to a point. The ways to wrap the 3-sphere round the 2-sphere are labelled by {a:whole numbers}: $π_3(S^2) = ℤ$.
:::

## Why it is true

Take any map from the 3-sphere to the sphere. Choose two points of the sphere and look at what lies above each. These are two closed curves in space. Count how often they are {a:linked}.

If you slide the map, the curves move, but the linking number is a whole number, and whole numbers cannot drift. For a map that has been shrunk to a point, the linking number is 0. For Hopf's map it is 1. So Hopf's map cannot be shrunk.

## You can find it in physics

The Hopf fibration describes the state of a *qubit*, the unit of a quantum computer. The ordinary sphere is the set of states you can tell apart, and the circle above each point is a hidden phase that no measurement reveals. It also appears in the study of magnetic fields and of rigid bodies that rotate.

::: precise
Regard $S^3$ as pairs of complex numbers $(z, w)$ with $|z|^2 + |w|^2 = 1$. The Hopf map sends $(z, w)$ to the ratio $z/w$ in the complex projective line, which is $S^2$. Its Hopf invariant is 1.
:::

::: quiz
What lies above a single point of the ordinary sphere?
- [ ] One point
- [x] A whole circle
> The big sphere has one extra dimension, and the circles use it up.

Why did homology not find this map?
- [x] The ordinary sphere has no hole of size 3 for homology to see
- [ ] Homology only works for flat shapes
> Homotopy sees something here that homology misses completely.
:::

::: recap
Space can be filled with circles, any two of them linked. That gives a wrapping of a 3-sphere round a 2-sphere that cannot be undone.
:::
