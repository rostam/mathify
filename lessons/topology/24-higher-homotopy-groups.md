---
title: Wrapping with spheres
part: 4
blurb: Higher homotopy groups, and why they are better behaved than loops.
---
A loop is a {g:circle} placed in a shape. It finds tunnels. To find a hollow, such as the inside of a football, a rope is no use. You need to {g:wrap} it, as you wrap a present.

So replace circles by {g:spheres}. All the ways of placing a sphere of dimension $n$ in a shape, up to sliding, form the {a:$n$-th homotopy group}. It is written $π_n$, and the group of loops is $π_1$.

::: theorem Spheres round themselves
The ways to wrap a {g:sphere of dimension $n$} around itself are labelled by {a:whole numbers}. The number counts how many times it is covered. Wrapping a sphere around one of {g:higher} dimension can always be {a:undone}.
:::

The second part is easy to believe. A rubber band on an orange slips off. The first part extends the winding number from circles to all spheres.

## Order stops mattering

Loops can be combined, and order may matter (lesson 10). For spheres it never does. To see why, draw a sphere as a square whose whole rim is crushed to one point. Combining two spheres then means putting two squares side by side.

::: demo swap
Slide the two blocks past each other.
:::

In a flat square there is room to go round. On a line there is not, and that is the difference between loops and everything above. Eduard Čech presented these groups in 1932. The experts found that order never matters and concluded that nothing new could come from them, and Čech withdrew his paper. They were wrong. Hurewicz took them up again three years later.

::: theorem Order never matters above size 1
For every {g:shape} and every $n$ from 2 up, the group $π_n$ is {a:commutative}: $f + g = g + f$.
:::

## Easy to define, hard to find

Homology can be calculated by a machine that runs on triangles. For homotopy groups there is no such simple routine. There is no Mayer–Vietoris rule either. Even for the ordinary sphere, a shape everyone knows, the full list of its homotopy groups is unknown today. The next lesson contains the first shock.

::: precise
$π_n(X, x)$ is the set of homotopy classes of maps from the $n$-cube to $X$ that send the boundary to $x$. $π_n(S^n) = ℤ$ by degree, and $π_k(S^n) = 0$ for $k < n$. The sliding argument is due to Eckmann and Hilton.
:::

::: quiz
What does $π_2$ look for?
- [ ] Tunnels
- [x] Hollows that a sphere can wrap
> A sphere in the shape that cannot be shrunk has caught something.

Why does the sliding trick fail for loops?
- [x] On a line, two blocks cannot get past each other
- [ ] Because loops are too long
> You need a second direction to go round.
:::

::: recap
Higher homotopy groups use spheres in place of loops. Their order never matters, but they are very hard to compute.
:::
