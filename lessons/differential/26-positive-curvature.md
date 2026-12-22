---
title: Curved enough to close up
part: 5
blurb: Positive curvature forces a world to be finite.
---
Two friends walk north from the equator, and their paths meet. Positive curvature pulls straight lines together. If it does so everywhere, and never too weakly, can the world still be endless?

::: demo diameter
Set the least curvature allowed. How far apart can two points be?
:::

::: theorem The Bonnet–Myers Theorem (1941)
If in a {g:complete world} the {a:Ricci curvature is at least that of a ball of radius $r$}, then no two points are farther apart than {a:$πr$}. So the world is {g:finite}.
:::

This is quite a statement. Each inhabitant measures only their own neighbourhood. If all of them report enough curvature, they know that their universe is finite, and how large it can be at most.

The word "enough" matters. An endless bowl such as $z = x^2 + y^2$ is curved positively everywhere, but ever more weakly as you climb.

## Why it is true

Take a shortest path that is longer than $πr$. The curvature along it pulls neighbouring paths together so strongly that they meet before the end. Then there is a shortcut, and the path was not the shortest. So a shortest path of such a length cannot exist.

## How positive must it be to be a sphere?

::: theorem The Differentiable Sphere Theorem (Brendle and Schoen, 2007)
Take a {g:closed world without loops that cannot be shrunk}. If at each point {a:all its curvatures are positive, and the smallest is more than a quarter of the largest}, it is {g:a sphere}, even smoothly.
:::

The quarter is exact. There are worlds other than spheres in which the ratio is exactly one quarter. The first version was proved around 1960. The word "smoothly" had to wait for almost fifty years, and for the method of lesson 30.

::: precise
If Ric $≥ (n-1)/r^2$ on a complete $n$-manifold, its diameter is at most $πr$, and its fundamental group is finite.
:::

::: quiz
Can a complete world with positive curvature be infinitely large?
- [x] Yes, if the curvature fades towards zero
- [ ] No, never
> The bowl shape is an example. The theorem needs a fixed lower limit.

A closed 3-dimensional world has positive curvature everywhere. Can its loops go on winding forever without repeating?
- [x] No, its fundamental group is finite
- [ ] Yes, as on a doughnut
> Unwind the world completely, and the result must still be finite.
:::

::: recap
Enough positive curvature everywhere closes a world up and limits its size. If it is even enough, the world is a sphere.
:::
