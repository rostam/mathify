---
title: Forgetting the order
part: 3
blurb: Hurewicz’s theorem: how homotopy and homology fit together.
---
We have two ways of finding tunnels: {a:homotopy}, which pulls loops in, and {a:homology}, which looks for rims. How are they related? The answer is neat. Homology is homotopy with the *order forgotten*.

::: demo tally
Build a walk. Then try to find one that homology thinks is nothing, though homotopy disagrees.
:::

On the figure eight, the walk $a b a^{-1} b^{-1}$ cannot be pulled in. But its totals are zero: one $a$ forwards, one $a$ back, and the same for $b$. Homology regards it as nothing.

::: theorem Hurewicz’s Theorem, for loops
For a {g:shape} in one piece, {a:first homology} is the {a:fundamental group} after you declare that {a:order does not matter}.
:::

## Why it is true

Walking $a$ and then $b$, or $b$ and then $a$, uses the same edges in the same directions. As a *sum* of edges, the two are equal. A chain is only a tally. It does not know what came first.

In the other direction, suppose a loop is a rim of some surface. Cut the surface open, as in lesson 4. If it has a handle, its rim reads $a b a^{-1} b^{-1}$. Such words are exactly what disappears when order is forgotten.

## The higher version

For wrapped spheres of dimension $n$ (lesson 24) there is a similar theorem, and it is even better.

::: theorem Hurewicz’s Theorem, for higher sizes
If a {g:shape} has no loops that get stuck, then its {a:first nonzero homotopy group} and its {a:first nonzero homology group} appear in the {a:same size and are equal}.
:::

This is a bridge from the easy side to the hard side. Homology can be calculated by a machine. So we get the first interesting homotopy group for free. After that, the two theories part ways, and the hard work begins.

Witold Hurewicz proved this in 1935, in a set of short papers that founded homotopy theory.

::: precise
$H_1(X)$ is the abelianisation of $π_1(X)$ for path-connected $X$. If $X$ is $(n-1)$-connected with $n ≥ 2$, then $π_n(X) = H_n(X)$.
:::

::: quiz
The group of the trefoil knot is complicated. Its first homology is just the whole numbers. What has been lost?
- [x] Everything that depends on order
- [ ] The number of strands
> Homology is the same for every knot. That is why knots need homotopy.

A simply connected shape has first nonzero homology ℤ in size 5. What do we learn?
- [x] Its first nonzero homotopy group is ℤ, in size 5
- [ ] It is a sphere
> That is the higher theorem. The shape could still be something else.
:::

::: recap
Forget the order of loops and homotopy becomes homology. In the first interesting size of a loop-free shape, the two agree.
:::
