---
title: Filling the floor
part: 17
blurb: Which tiles leave no gaps.
---
Look at the floor of your bathroom. Probably it is covered with squares, without {g:gaps} and without overlaps. Which other shapes can do this?

Take tiles with equal sides and equal corners. Where several corners meet, together they must give a full turn, {a:360 degrees}. So you only need to ask: **does the corner fit into 360 a whole number of times?**

::: demo px-corners
Add corners to the tile. When does no gap remain?
:::

- Triangle: 60 degrees, fits 6 times.
- Square: 90 degrees, fits 4 times.
- Pentagon: 108 degrees, fits 3 times and leaves a gap of 36.
- Hexagon: 120 degrees, fits 3 times.

With more corners the angles are larger than 120 degrees. Then not even three fit.

::: theorem Three regular floors
Among {g:tiles with equal sides and corners} only {a:three} cover the floor on their own, corner to corner: the triangle, the square and the hexagon.
:::

If the sides may differ, there is much more to discover. Every triangle and every shape with four corners fills the floor. With five corners it depends. For pentagons without dents there are exactly 15 kinds that work, and the list was not finished until 2017.

::: precise
A tiling is a covering of the plane by copies of the tile whose interiors do not overlap. For regular $p$-gons with $q$ at each corner one needs $1/p + 1/q = 1/2$.
:::

::: quiz
Why does the regular pentagon not cover the floor?
- [x] Its corner does not fit into 360 degrees evenly
- [ ] It has too few corners
> Three pentagons leave a gap, and four do not fit.

Which shapes always cover the floor?
- [x] Every shape with four straight sides
- [ ] Every shape with five straight sides
> With five sides, only 15 kinds without dents work.
:::

::: recap
A tile covers the floor if copies of it leave no gaps. Of the regular shapes only the triangle, the square and the hexagon can do it.
:::
