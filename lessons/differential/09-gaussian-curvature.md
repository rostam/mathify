---
title: Bowl, pipe or saddle
part: 2
blurb: One number that sorts all surfaces into three kinds.
---
We have two numbers at each point. Carl Friedrich Gauss had the idea to *multiply* them. The result is the most important number in this course, the {a:Gaussian curvature} $K$.

::: demo gauss
Change the two bendings. Watch the sign of the product.
:::

::: theorem The three kinds of point
Let $K$ be the {a:product of the two principal curvatures}. If {a:$K$ is positive}, the surface looks like a {g:bowl}. If {a:$K$ is negative}, it looks like a {g:saddle}. If {a:$K$ is zero}, at least one direction does not bend at first sight, as on a {g:pipe}.
:::

It does not matter whether you look from above or below. Seen from the other side both numbers change sign, and minus times minus is plus.

## Find them at home

- An egg has $K$ positive everywhere. So does a football.
- A sheet of paper has $K$ zero, even when you roll it up.
- A crisp in the shape of a saddle has $K$ negative. So does the edge of a lettuce leaf.
- A doughnut has all three. The outside is like a bowl and the inside like a saddle. In between are two circles where $K$ is zero.

## Another way to see it

Gauss looked at which way the surface faces. Take a small patch and collect all the directions in which it points straight out. On a strongly curved patch there are many different directions. On a flat one there is just one. $K$ compares how much *direction* there is with how much *area*. We will use this in lesson 17.

::: precise
$K = κ_1κ_2$ is the determinant of the shape operator. The map that sends each point to its unit normal, as a point of the unit sphere, multiplies small areas by $|K|$.
:::

::: quiz
A sheet of paper is rolled into a tube. What is $K$?
- [ ] Positive
- [x] Zero
> It bends in one direction, but not in the other, and anything times zero is zero.

Where on a doughnut is $K$ negative?
- [ ] On the outer side
- [x] Around the hole
> There it bends one way along the ring and the other way around the tube.
:::

::: recap
Multiply the two bendings. Plus means bowl, minus means saddle, zero means that at least one direction is straight.
:::
