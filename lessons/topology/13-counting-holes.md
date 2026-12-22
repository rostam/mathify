---
title: What is a hole?
part: 3
blurb: Homology begins with one idea: a loop that is not the rim of anything.
---
We have spoken of holes for twelve lessons without saying what one is. That is awkward, because a hole is a place where there is *nothing*. How do you describe a nothing?

Homology gives a beautiful answer: **you look at what goes round it.**

::: demo fill
Click triangles to fill or empty them. Count the holes.
:::

Every triangle in the net has a {g:rim}, a loop of three edges. If the triangle is filled, its rim is the edge of something solid. If it is empty, the rim goes round a hole.

::: theorem The definition of a hole
A {g:hole} is a {a:closed loop} that is {a:not the rim} of any solid part. Two loops count as the same hole if together they form the rim of something.
:::

## It works in every size

- **Size 0.** Two points in separate pieces, with no path between them. This counts {g:pieces}.
- **Size 1.** A loop that is not the rim of a sheet. This counts {g:tunnels}, as in a ring.
- **Size 2.** A closed skin that is not the surface of anything solid. This counts {g:hollows}, as in a football.
- **Size 3 and up.** We cannot picture these, but the same words make sense.

The number of independent holes of each size is called a {a:Betti number}, after Enrico Betti.

## How this differs from homotopy

Homotopy asks if a loop can be *pulled in*. Homology asks if it is the *rim of something*. The second question is more forgiving, since the "something" may be any surface at all, even one with handles.

So homology sees less. Why use it? Because it can be {a:computed}. A computer can find the homology of any shape built from triangles, in any size. With homotopy, as you will see in lesson 28, even spheres are too hard.

::: precise
$H_n(X)$ is the group of $n$-cycles modulo the group of $n$-boundaries. The Betti number $b_n$ is the rank of $H_n(X)$.
:::

::: quiz
A football (only the skin) has which holes?
- [ ] One of size 1
- [x] One of size 2
> Every loop on it is the rim of a patch. But the skin itself encloses a hollow.

What do the holes of size 0 count?
- [x] The separate pieces
- [ ] The points
> Two points are "the same" when a path joins them. So there is one for each piece.
:::

::: recap
A hole is a closed thing that is not the rim of a solid thing. That works in every dimension.
:::
