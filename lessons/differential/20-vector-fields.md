---
title: How to park a car
part: 4
blurb: Two motions, done in the right order, create a third.
---
A car can do two things: roll forwards or backwards, and turn. It can never slide sideways. And yet people park sideways into a gap every day. How?

They do this: roll a little, turn a little, roll back, turn back. You might think that this cancels out. It does not. A small sideways shift is left over.

::: demo parking
Repeat the four moves and see where the car ends up.
:::

## Arrows at every point

Think of all positions of the car as a {g:manifold}. "Roll" tells you at each position which way to go. So it is an arrow at every point, a {a:vector field}. "Turn" is another one. A wind map is a familiar example.

When you do two such flows in turn and then undo them, the leftover is a new vector field, called the {a:Lie bracket} of the two. For the car, the bracket of rolling and turning is *sideways*.

::: theorem When order does not matter
Two {g:flows} can be done in {a:either order with the same result} exactly when their {a:bracket is zero}.
:::

## When are you stuck?

::: theorem The Frobenius Theorem
Suppose you may only move in certain directions. If {a:brackets never give a new direction}, the world falls apart into {g:layers}, and you can never leave the layer you start in.
:::

A car is the opposite case. Rolling, turning and their bracket together give every direction. So a car can reach every position, even in a tight space, if you have enough patience.

The same calculation shows how a cat that falls upside down can land on its feet, with nothing to push against, and how a satellite can turn itself with small inner wheels.

::: precise
$[X, Y] = XY - YX$ as derivations. Going along $X$, $Y$, $-X$, $-Y$ for time $ε$ each moves a point by $ε^2[X, Y]$ to leading order, up to sign conventions. A distribution is integrable exactly when it is closed under brackets.
:::

::: quiz
You roll 10 cm, turn 10 degrees, then roll back and turn back. Where is the car?
- [ ] Exactly where it began
- [x] A little to the side
> Order matters, so the moves do not cancel.

You make each of the four moves half as large. How large is the leftover?
- [ ] Half
- [x] About a quarter
> It grows with the product of the two sizes. That is why parking takes so many small moves.
:::

::: recap
Doing two motions back and forth leaves a third. If it points somewhere new, you can go where neither motion could take you.
:::
