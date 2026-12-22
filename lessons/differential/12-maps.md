---
title: Why every map lies
part: 2
blurb: Choosing which kind of truth to give up.
---
On many maps of the world Greenland looks as large as Africa. In fact Africa is about 14 times larger. The map makers were not careless. By the last lesson, *no* flat map can get all distances right. So they had to choose what to sacrifice.

::: demo mapping
All the yellow patches are circles of the same size on the globe.
:::

## Two honest compromises

**Keep the angles.** On such a {g:conformal} map, small shapes look right, but sizes are wrong. Gerardus Mercator's map of 1569 is of this kind. A ship that holds a steady compass course follows a straight line on it. That is why sailors loved it, and why online maps still use it when you zoom in to a street.

**Keep the areas.** On such a map every country gets its fair share of paper, but shapes are squashed. It is the right choice for showing forests or populations.

::: theorem You cannot have both
A flat map of a piece of the {g:globe} that keeps {a:all angles} and {a:all areas} would keep all distances. By Gauss's theorem {a:no such map exists}.
:::

## How far can angles take you?

If you give up on sizes, a lot becomes possible.

::: theorem Every surface has good local maps
Every small piece of {g:any smooth surface} can be mapped onto a flat sheet with {a:all angles correct}.
:::

Gauss proved this in 1822 for a large class of surfaces, and the general case came later. Such maps are used today to flatten scans of the brain, and to paint pictures onto the figures in computer games.

::: precise
Mercator's map sends latitude $φ$ to height $y = ln tan(π/4 + φ/2)$. Its scale at latitude $φ$ is $1/cos φ$, equal in all directions. Coordinates in which the metric is $λ^2(du^2 + dv^2)$ are called isothermal.
:::

::: quiz
Why does Greenland look so large on Mercator's map?
- [ ] An error of measurement
- [x] The scale grows towards the poles, to keep the angles right
> At 72 degrees north, lengths are drawn about three times too large, and areas about ten times.

You want to show how much rainforest is left. Which map do you choose?
- [x] One that keeps areas
- [ ] One that keeps angles
> For comparing sizes, areas must be right.
:::

::: recap
A flat map can keep angles or areas, but not both. Curvature makes the perfect map impossible.
:::
