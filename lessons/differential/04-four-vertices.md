---
title: The rule of four
part: 1
blurb: Every closed curve has at least four special points.
---
Look at an egg lying on its side. The curvature is largest at the pointed end and at the blunt end, and smallest on the two long sides. That makes four special places: two *most* bent and two *least* bent. Such places are called {g:vertices}.

Try to draw a smooth closed curve with only two: a single sharpest place and a single flattest one, and a steady change in between. It seems easy.

::: demo vertices
Change the shape. The yellow points are where the curvature stops rising or falling.
:::

::: theorem The Four Vertex Theorem
Every smooth closed {g:plane curve that does not cross itself} has {a:at least four} vertices, places where the curvature is highest or lowest nearby.
:::

Syamadas Mukhopadhyaya proved this in 1909 for curves without dents. Adolf Kneser proved the general case in 1912.

## Why two will not do

Suppose there were only one sharpest and one flattest place. Draw the straight line through them. On one side of the line the curve would be everywhere more bent than some fixed amount, and on the other side everywhere less. But a side that bends more cannot close up neatly with a side that bends less. The two ends would miss each other.

The numbers must balance around the whole curve, and a single high and low cannot do that.

## It also works backwards

In 1997 Björn Dahlberg showed the reverse. Write down any pattern of curvature with two highs and two lows, or a pattern that is always the same positive number. Then some closed curve has it. So the rule of four is not one condition among many. It is the *only* one.

::: precise
A vertex is a critical point of the curvature function $κ$. A circle has constant $κ$, so all its points are vertices.
:::

::: quiz
How many vertices does an ellipse have?
- [x] Four
- [ ] Two
> Two at the narrow ends and two on the long sides. It has the smallest number possible.

Can a smooth closed curve without crossings have exactly three highs and three lows?
- [x] Yes
- [ ] No
> That gives six vertices, which is more than four. A rounded triangle does it.
:::

::: recap
The bending of a closed curve must rise and fall at least twice. Two special points are never enough.
:::
