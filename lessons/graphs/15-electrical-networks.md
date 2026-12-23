---
title: The network as a circuit
part: 3
blurb: How far apart are two dots, if you count all the ways?
---
How close are two people in a network? The shortest path is one answer. But two people with ten common friends are surely closer than two with only one, even though the shortest path is the same.

Here is a better measure. Imagine that every line is a wire with a resistance of 1. Connect a battery to the two dots and measure the resistance between them.

::: demo resist
Choose two dots. The width of each line shows the current.
:::

This is the {a:effective resistance}. Every additional route makes it smaller.

::: theorem Resistance is a distance
The {a:effective resistance} behaves like a {g:distance}: it is never more than the shortest path, and a detour through a third dot is {a:never shorter}.
:::

## Skeletons decide

Kirchhoff found that the resistance along a line is connected with the skeletons of the last lesson.

::: theorem Resistance and spanning trees
The {a:resistance between the ends of a line} is the share of all {g:spanning trees} that {a:use this line}.
:::

If a line is the only bridge between two halves, every skeleton needs it, and the resistance is 1. If there are many ways around, few skeletons need it, and the resistance is small. So resistance tells how *indispensable* a line is.

Every skeleton has $n - 1$ lines. So if you add up the resistances of all lines, you always get exactly $n - 1$. Ronald Foster noticed this in 1949.

Chemists use the same measure to compare molecules, and biologists use it to see how easily animals can move between habitats.

::: precise
$R(a, b) = (e_a - e_b)^TL^+(e_a - e_b)$, where $L^+$ is the pseudoinverse of $L$. For an edge $e$, $R(e)$ is the probability that a uniformly random spanning tree contains $e$.
:::

::: quiz
You add a line anywhere in the network. What can happen to the resistance between two dots?
- [x] It gets smaller or stays the same
- [ ] It may grow
> One more route can only help the current.

A line has resistance 1 between its ends. What do you know?
- [x] It is the only connection between two parts
- [ ] It carries no current
> Any other way around would lower the resistance.
:::

::: recap
Resistance measures closeness by counting all routes at once. It also says how much a network depends on each line.
:::
