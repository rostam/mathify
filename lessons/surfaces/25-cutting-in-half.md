---
title: Cutting in half cheaply
part: 5
blurb: Planar networks always have a weak spot, and computers use it.
---
You want to split a large task between two computers. They should have to talk to each other as little as possible. So you look for a few dots whose removal cuts the {g:network} into two parts of similar size.

::: demo tg-cut
Enlarge the network. How large is the share of dots that you must remove?
:::

For some networks that is hopeless. But planar networks always have such a weak spot. In a grid with 100 × 100 dots, 100 dots are enough to separate 10,000. The larger the network, the smaller the share!

::: theorem The Planar Separator Theorem (Lipton and Tarjan, 1979)
From every {g:planar network} with {a:$n$} dots you can remove {a:fewer than $3√n$} dots so that {a:no remaining part} contains {a:more than two thirds} of all dots.
:::

With this you can *divide and conquer*: cut, solve the parts separately, put them together. And each part is planar again, so you can cut it again.

This makes many calculations faster: finding the shortest routes on road maps, solving large systems of equations for bridges and aircraft wings, and planning chips. Road networks are not quite planar because of bridges. But they are close enough.

On surfaces with holes it works too: with $g$ handles about {a:$√(gn)$} dots are enough. And even for all networks without a given minor there is such a theorem.

::: precise
Every planar graph has a separator of at most $√(8n)$ vertices leaving components of at most $2n/3$ vertices, found in linear time. Genus $g$: $O(√(gn))$ (Gilbert, Hutchinson and Tarjan, 1984). $K_h$-minor-free: $O(h^{3/2}√n)$ (Alon, Seymour and Thomas, 1990).
:::

::: quiz
How many dots do you have to remove to divide a grid of 100 × 100?
- [x] About 100
- [ ] About 5,000
> One column in the middle is enough.

Why is it good that the parts are planar again?
- [ ] They then look nicer
- [x] You can cut them again in the same way
> So a large task becomes many tiny ones.
:::

::: recap
Every planar network with $n$ dots can be split by removing about $√n$ dots. That speeds up many calculations.
:::
