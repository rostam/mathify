---
title: Worlds without an outside
part: 4
blurb: How to describe a shape that does not sit in anything.
---
A street atlas describes a whole country with flat pages. No page shows everything, but neighbouring pages overlap, and where they do, you can see how to pass from one to the other. If you had only the atlas, you would still know the country completely.

That is how mathematicians describe a curved world, without ever saying what it sits in. Such a world is called a {g:manifold}. The pages are called {a:charts}, and all of them together form an {a:atlas}.

::: demo charts
Move the point on the globe. See where each of the two charts puts it.
:::

::: theorem A manifold is an atlas
An $n$-dimensional {g:manifold} is a space in which {g:every point} has a neighbourhood that can be described by {a:$n$ numbers}, with {a:smooth rules} for changing from one description to another.
:::

## One page is not always enough

The sphere cannot be mapped onto a single flat page without a tear or a missing point. Two pages are enough. One leaves out the North Pole and the other leaves out the South Pole.

## Why bother?

Because many important worlds have no outside.

- **The universe.** We live inside it. If it is curved, it is not curved *into* anything we could point at.
- **All positions of a robot arm.** Each position is a point. With six joints this is a 6-dimensional manifold.
- **All possible rotations** of an object. They form a 3-dimensional world with a surprising shape.

Bernhard Riemann presented this idea in a lecture in 1854. He was 27 and had to give it to get a teaching post. Gauss, who was in the audience, is said to have been deeply impressed.

::: precise
A smooth manifold is a Hausdorff, second countable space with an atlas of charts to $ℝ^n$, whose transition maps are smooth.
:::

::: quiz
How many flat charts do you need at least for a sphere?
- [ ] One
- [x] Two
> One page always misses at least one point.

What does "curved" mean for a world without an outside?
- [x] Measurements made inside it do not follow the rules of flat space
- [ ] It bends into a higher dimension
> By Gauss's remarkable theorem, curvature can be found from the inside.
:::

::: recap
A manifold is a world described by overlapping maps. It needs no space around it.
:::
