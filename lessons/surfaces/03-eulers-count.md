---
title: Euler’s count
part: 1
blurb: Dots minus lines plus regions is always two.
---
Take any drawing without crossings that hangs together. Count three things: the {a:dots}, the {a:lines} and the {a:regions}, including the outside. Now calculate dots minus lines plus regions.

::: demo tg-euler
Take away one line after another. What happens to the three numbers?
:::

It always comes out as {a:2}. Leonhard Euler noticed this in 1750 for solids such as the cube: 8 corners − 12 edges + 6 faces = 2.

The figure also shows the proof. Take away lines one at a time.

- If a line has different regions on its two sides, they become one. Lines and regions both go down by one. The sum stays the same.
- If a dot hangs on a single line, remove both. Dots and lines both go down by one. The sum stays the same again.

At the end a single dot is left, with one region around it: 1 − 0 + 1 = 2. Since nothing ever changed, it was 2 from the start.

::: theorem Euler’s Formula
For every {g:connected drawing without crossings} on paper or on a ball: {a:dots − lines + regions = 2}.
:::

Why is this so strong? The number of regions seems to depend on *how* you draw. Now we see that it is fixed by the network alone. That is exactly the kind of statement with which one can exclude *all* drawings at once.

::: precise
For a connected plane graph with $V$ vertices, $E$ edges and $F$ faces: $V - E + F = 2$. With $k$ components: $V - E + F = 1 + k$.
:::

::: quiz
A drawing without crossings has 6 dots and 9 lines and hangs together. How many regions does it have?
- [x] 5
- [ ] 4
> 6 − 9 + 5 = 2.

Why does the sum stay the same when a line between two regions is removed?
- [x] There is one line less and one region less
- [ ] Because lines do not count
> Lines count with a minus sign, regions with a plus sign, so both changes cancel.
:::

::: recap
Dots − lines + regions = 2 for each drawing without crossings. So the number of regions does not depend on the drawing.
:::
