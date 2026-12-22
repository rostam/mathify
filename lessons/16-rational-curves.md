---
title: One dial to draw them all
part: 4
blurb: How a turning line finds every whole-number right triangle.
---
Some curves can be drawn by turning a single dial. For each setting of the dial, two formulas give you a point, and as the dial turns the point runs along the whole curve.

The {g:circle} is one of them. Fix the leftmost point and draw a line through it with slope $t$. By Bézout, the line meets the circle in one other point. Turn the line and that point visits the entire circle.

::: demo stereo
Set the slope as a fraction: rise over run. Read off the triangle.
:::

The formulas come out as

$$ x = (1 - t^2)/(1 + t^2),  y = 2t/(1 + t^2) $$

## A bonus nearly 4000 years old

If the slope is a fraction, both coordinates are fractions. Clear the bottoms and you get whole numbers with $a^2 + b^2 = c^2$: a right triangle with whole-number sides, like 3, 4, 5. Babylonian scribes were already listing such triangles on clay tablets.

It works in reverse as well. Every such triangle gives a point on the circle with fraction coordinates, and joining that to the fixed point gives a slope that is a fraction. So the dial finds {a:all of them}.

::: theorem Conics are controlled by a dial
If a smooth {g:conic} whose equation uses only fractions has {g:one point} with fraction coordinates, then it has {a:infinitely many}, and a single dial produces all of them.
:::

You need that first point. The circle $x^2 + y^2 = 3$ has no fraction points at all, so there is nowhere to fix the line.

## Which curves have a dial?

A curve with a dial is called {g:rational}. Lines and conics are rational. So is the self-crossing cubic from the last lesson: lines through its crossing point do the job, because the crossing already uses up 2 of the 3 meetings.

A *smooth* cubic is not rational. No dial exists, however cleverly you look. Something about its shape gets in the way, and the next lesson shows what.

::: precise
A curve is rational if it is birational to the projective line. A smooth conic over a field $K$ (of characteristic not 2) with a $K$-point is isomorphic to the projective line over $K$.
:::

::: quiz
Slope 1/2 gives the triangle 3, 4, 5. How many whole-number right triangles exist that are not just enlargements of each other?
- [ ] 16
- [x] Infinitely many
> There are infinitely many fractions to use as slopes.

Why does each line through the fixed point give just one new point?
- [x] A line meets a circle twice, and one meeting is already used
- [ ] Because circles are round
> Bézout: 1 × 2 = 2.
:::

::: recap
Some curves can be traced by one dial. For the circle, that dial lists every whole-number right triangle.
:::
