---
title: How heat spreads
part: 20
blurb: Everything becomes even.
---
Heat one end of a metal rod and then wrap it up well, so that no heat escapes. What happens? The hot end cools down and the cold end warms up, until {g:the rod} is equally warm everywhere.

The rule behind it is astonishingly simple. **Every place moves towards the average of its neighbours.** If it is warmer than they are, it gives heat away. If it is colder, it receives some.

::: demo px-rod
Let time pass. Watch the hottest place.
:::

::: theorem The heat equation (Fourier, 1822)
The {a:temperature} of a place changes in proportion to the difference between the {g:average of its surroundings} and the place itself.
:::

No heat is lost, because the rod is wrapped up. The total stays the same, it is only shared out better. In the end everything has the average temperature.

But the question of this course is not about the end. It is about the time **shortly before**. The differences are then tiny, but they are still there. Where is the hottest place at that moment? In the middle? At the edge? This is the hot spots question.

::: precise
$∂u/∂t = Δu$ with insulated boundary: the derivative of $u$ across the boundary is 0. Then the integral of $u$ is constant, and $u$ tends to its mean value.
:::

::: quiz
When does a place get warmer?
- [x] When its surroundings are warmer on average
- [ ] When it lies in the middle
> Only the comparison with the surroundings counts.

What does "wrapped up" mean?
- [x] No heat escapes at the edge
- [ ] The rod stays hot at one end
> The heat remains in the rod and spreads out.
:::

::: recap
Heat evens out, because every place moves towards the average of its surroundings. In a wrapped body the total heat stays the same.
:::
