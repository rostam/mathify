---
title: Flat when you look closely
part: 2
blurb: Why the Earth seemed flat, and why that is useful.
---
From where you stand, the ground looks flat. That is not a silly mistake. It is what every smooth {g:surface} looks like from close by, and it is the way into the geometry of surfaces.

::: demo zoom
Zoom in on one point of the surface.
:::

The flat sheet that the surface settles down to is called the {g:tangent plane}. A book lying on a football shows it.

::: theorem The Tangent Plane
At every point of a smooth {g:surface} there is exactly one {g:flat plane} that fits it to first order. If you zoom in {a:10 times}, the gap between the two looks about {a:10 times smaller} still.
:::

## Coordinates for a curved world

To describe a place on Earth you give two numbers, latitude and longitude. It takes *two* numbers to say where you are on a surface, however it is bent. That is what makes it 2-dimensional.

Any such pair of numbers is only a labelling, like the grid printed on a map. The poles show the danger: there, the longitude makes no sense, although nothing is wrong with the Earth itself. Good geometry must not depend on the labels.

## What is lost by zooming in

The tangent plane tells you which way the surface faces. It does not tell you how the surface *bends*. That information is in the small gap between the surface and the plane. In the next lesson we look into the gap.

::: precise
Near a point the surface is the image of a smooth map $X(u, v)$ whose partial derivatives $X_u$ and $X_v$ are linearly independent. They span the tangent plane.
:::

::: quiz
How many numbers do you need to say where you are on a surface?
- [ ] Three, because it sits in space
- [x] Two
> Latitude and longitude are enough, even though the Earth is a ball in space.

At the North Pole every longitude is equally right. What does that show?
- [ ] The Earth has a sharp point there
- [x] The labels have a problem, not the surface
> A different grid would make the pole look perfectly ordinary.
:::

::: recap
Close up, every smooth surface is flat. How it bends is hidden in the tiny gap between surface and plane.
:::
