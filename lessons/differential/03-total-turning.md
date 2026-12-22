---
title: One full turn
part: 1
blurb: However you wander, coming home costs exactly 360 degrees.
---
Walk once around a square block. At each of the four corners you turn 90 degrees. Together that is 360. Around a triangular block you turn three times, by larger angles, and again the total is 360.

Now take any closed trail with smooth bends, some to the left and some to the right. Count left turns as plus and right turns as minus.

::: demo turning
Walk along the trail and watch your compass.
:::

::: theorem The Turning Theorem (Hopf, 1935)
Walk once around a closed {g:curve that does not cross itself}. Your total turning is {a:exactly 360 degrees}.
:::

## Why it is surprising

Curvature is a *local* thing, measured at one spot at a time. The total is *global*: it knows that the curve closes up. Dent the curve and you add some left turning, but you add exactly the same amount to the right. The books always balance.

This is the first example of a pattern that returns again and again: **add up curvature and you learn about the whole shape**.

## Why it is true

You come home facing the way you started, so the total must be a whole number of full turns. Whole numbers cannot change slowly. Now bend the trail gently into a circle without letting it cross itself. The total cannot jump along the way, and for the circle it is one turn.

If a trail does cross itself, other whole numbers are possible. A figure eight has total 0.

::: precise
For a simple closed plane curve of length $L$ walked anticlockwise, the integral of the signed curvature is $2π$. In general it is $2π$ times the rotation index.
:::

::: quiz
You dent a round trail inwards. What happens to the total turning?
- [ ] It grows
- [x] Nothing, it stays at 360 degrees
> The extra bends to one side are paid for on the other side.

What is the total for a figure eight?
- [x] 0
- [ ] 720
> One loop turns left, the other turns right by the same amount.
:::

::: recap
A closed path without crossings always turns 360 degrees in total. Local bending adds up to a global fact.
:::
