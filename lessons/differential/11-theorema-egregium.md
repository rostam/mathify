---
title: The remarkable theorem
part: 2
blurb: Gauss’s surprise of 1827, and how to hold a slice of pizza.
---
The Gaussian curvature was defined with the help of the space around the surface. We sliced and looked from outside. An ant could never do that. So it should have no way of finding $K$.

It does. Gauss was so struck by this that he called his result *theorema egregium*, the remarkable theorem.

::: theorem Gauss’s Theorema Egregium (1827)
The {a:Gaussian curvature} can be found from {a:measurements within the surface alone}. So if you {g:bend a surface without stretching} it, $K$ does not change at any point.
:::

::: demo unroll
This surface bends into a completely different one. No distance within it changes.
:::

## How the ant does it

The ant ties a string to a post, walks around it with the string pulled tight, and measures the round trip. On flat ground, a string of length $r$ gives $2πr$. On a ball the trip is *shorter* than that, because the ground closes in. On a saddle it is *longer*. The difference gives $K$.

## Your lunch

Take a flat slice of pizza. It has $K = 0$, and since dough hardly stretches, it stays that way. So at each point one direction must remain straight. If you do nothing, the tip chooses to hang down. But fold the crust into a U, and you have used up the bending. Now the direction towards the tip has to stay straight, and the topping stays on.

The same trick makes corrugated iron stiff, and a blade of grass stand up.

## Why no map is perfect

A ball has positive $K$ and a sheet of paper has zero. Bending cannot turn one into the other. So **every flat map of the Earth is wrong somewhere**, however clever the maker. More about this in the next lesson.

::: precise
A circle of radius $r$ around a point has length $2πr(1 - Kr^2/6 + …)$. The Gauss equation expresses $K$ through $E$, $F$, $G$ and their first and second derivatives.
:::

::: quiz
Can you wrap a ball in paper with no folds or creases?
- [ ] Yes, if you are careful
- [x] No
> Paper has K = 0 and a ball does not. Without stretching or folding it is impossible.

An ant walks a circle of radius 1 metre and measures less than $2π$ metres. What does it conclude?
- [x] Its world is curved like a ball there
- [ ] Its world is curved like a saddle there
> When the ground closes in on itself, circles come out too short.
:::

::: recap
Curvature can be measured from the inside. Bending never changes it, only stretching does.
:::
