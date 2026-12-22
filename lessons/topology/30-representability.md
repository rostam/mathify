---
title: Cohomology is homotopy in disguise
part: 5
blurb: Eilenberg–MacLane spaces: the two great theories turn out to be one.
---
Our two theories seem like opposites. {a:Cohomology} is orderly and computable. {a:Homotopy} is wild. This lesson shows that the first is a special case of the second.

Start with a doughnut and paint it. Use a wheel of colours, where red fades to yellow, to white, to blue and back to red. The paint must change gradually, with no sudden edges.

::: demo stripes
Choose how many times the colours cycle in each direction.
:::

A painting is a {g:map} from the doughnut to the {g:colour circle}. Slide one painting into another, and it counts as the same. What remains is a pair of whole numbers. But a pair of whole numbers is also a measuring device for loops, an element of size 1 cohomology. The two are the same thing.

::: theorem Size 1 cohomology is maps to a circle
For every {g:cell complex}, the elements of {a:first cohomology} are exactly the {g:maps to the circle}, up to homotopy.
:::

## A target for every size

The circle works because it has a single homotopy group, ℤ in size 1. Samuel Eilenberg and Saunders Mac Lane built, for every size $n$, a shape whose *only* homotopy group is ℤ in size $n$. It is written $K(ℤ, n)$.

- $K(ℤ, 1)$ is the circle.
- $K(ℤ, 2)$ is the infinite complex projective space.
- Later ones are infinite and hard to imagine, but they exist.

::: theorem Cohomology is represented
For every {g:cell complex} $X$, {a:cohomology of size $n$} is the same as {g:maps from $X$ to $K(ℤ, n)$}, up to homotopy.
:::

The orderly theory asks about maps *into* very simple targets. Homotopy groups ask about maps *from* spheres into the shape. It is one idea read in two directions.

## A new kind of number

Edgar Brown proved in 1962 that this is a general pattern. Any theory that obeys the basic rules of cohomology comes from a family of target shapes. Such a family is called a {a:spectrum}. So one can *invent* new cohomology theories by choosing new targets. Many modern topologists treat spectra as a kind of generalised number: they can be added and multiplied, and the "number one" is the sphere spectrum, built from all spheres.

::: precise
$H^n(X; G)$ is naturally isomorphic to $[X, K(G, n)]$. By Brown representability every generalised cohomology theory on CW complexes has the form $E^n(X) = [X, E_n]$ for a spectrum $E$.
:::

::: quiz
What is special about $K(ℤ, n)$?
- [x] It has only one nontrivial homotopy group
- [ ] It is a sphere of dimension $n$
> Spheres have infinitely many. That is what makes them difficult.

A sphere is painted with the colour wheel. How many essentially different paintings are there?
- [x] One
- [ ] Infinitely many
> The sphere has no first cohomology. Every painting can be faded to a single colour.
:::

::: recap
Cohomology counts maps into specially chosen shapes. New choices give new theories, and that opened up modern homotopy theory.
:::
