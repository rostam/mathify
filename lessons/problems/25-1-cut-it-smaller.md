---
title: Cut it smaller
part: 25
blurb: Three pieces for a disc.
---
How large is a shape? One measure is its {a:diameter}: the greatest distance between two of its points. For {g:a disc} this is the usual diameter. For a square it is the diagonal.

Now cut the shape so that **every piece has a smaller diameter** than the whole. How many pieces do you need?

::: demo px-cutdisc
Cut the disc into sectors. From how many pieces on are all of them smaller?
:::

With two halves it does not work: each half still contains two points at opposite ends. With three equal sectors it works. Each has a diameter of only {a:87 percent}.

But perhaps two pieces are enough if you cut in a cleverer way, with a wavy line? No. The rim of the disc is a closed curve. If you divide it between two pieces, then somewhere the two meet. **At this place** the point opposite belongs to one of the two pieces as well, and that piece has the full diameter.

::: theorem A disc needs three
{g:A disc} cannot be cut into two pieces of smaller diameter, but it can be cut into {a:three}.
:::

::: precise
The diameter of a set is the supremum of the distances between its points. If two closed sets cover a circle, then one of them contains two opposite points. This is the Borsuk–Ulam Theorem for the circle.
:::

::: quiz
What is the diameter of a square?
- [x] The length of its diagonal
- [ ] The length of its side
> The two points that are farthest apart lie at opposite corners.

Why are two pieces not enough for a disc?
- [x] One piece always contains two opposite points
- [ ] The pieces would have different sizes
> The size of the area does not matter, only the greatest distance.
:::

::: recap
The diameter is the greatest distance within a shape. To make a disc smaller in this sense, you need three pieces.
:::
