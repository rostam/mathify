---
title: A ruler for ants
part: 2
blurb: Geometry for someone who can never leave the surface.
---
Imagine an ant that lives on a surface. It cannot jump and cannot look up. It does not know about the space around it. What can it find out about its world?

It can walk and measure lengths. From lengths it gets angles and areas. That is all it has.

::: demo ruler
Move up and down the globe. How long is one degree of longitude?
:::

## The ruler has to travel

On a flat map of the world, one step to the right means one degree of longitude. At the equator that is about 111 kilometres. In Oslo it is about 56, and at the pole it is zero. So the map needs a note at each point: "here, a step of this kind is this long".

That collection of notes is called the {a:metric}. Give the ant the metric, and it can calculate every length.

::: theorem What the ant can know
All {g:lengths, angles and areas} on a surface can be calculated from the {a:metric} alone. You never need to know how the surface sits in space.
:::

## Bending without stretching

Roll up a sheet of paper on which an ant lives. No distance *within the paper* changes, so the ant notices nothing. We call two such surfaces {g:isometric}. For the ant they are one and the same world.

That leads to the great question of the next lesson. Is there any kind of bending the ant *can* notice?

::: precise
In coordinates the length of a small step is given by $ds^2 = E du^2 + 2F du dv + G dv^2$, the first fundamental form. On a sphere of radius $R$ with latitude $φ$ and longitude $λ$ it is $R^2(dφ^2 + cos^2φ dλ^2)$.
:::

::: quiz
What does the metric tell you?
- [x] How long a small step is, at each place and in each direction
- [ ] How the surface sits in space
> From small steps you can add up any length.

An ant lives on a sheet of paper, and you roll it into a tube. What does it notice?
- [x] Nothing, as long as it only measures small regions
- [ ] All distances become shorter
> Only a trip right around the tube would surprise it. No small piece has changed.
:::

::: recap
The metric is a travelling ruler. Everything you can measure without leaving the surface comes from it.
:::
