---
title: Untangling a crossing
part: 4
blurb: Hironaka’s theorem: every sharp shape is the shadow of a smooth one.
---
Look at a flyover from a satellite photo and the two roads seem to cross. Stand beside it and you see that one passes above the other. The crossing was an illusion of the flat picture.

Could every {g:singular point} be an illusion like that?

::: demo blowup
Lift the curve, then drag to look at it from the side.
:::

The trick is to use the *slope*. The curve passes through the centre twice, once going up and once going down. Give every point a new coordinate, its height, equal to the slope of the line joining it to the centre. The two passes get different heights, so they separate.

This move is called a {g:blow-up}. It replaces one point by all the directions through that point.

## In the algebra

Take $y^2 = x^3 + x^2$ and call the slope $t$, so $y = tx$. Substitute: $t^2x^2 = x^3 + x^2$. Now divide by $x^2$, and you are left with $t^2 = x + 1$. That is a {g:parabola}, perfectly smooth. The crossing at $x = 0$ has become two separate points, $t = 1$ and $t = -1$.

::: theorem Hironaka’s Theorem (1964)
Every {g:variety} over the complex numbers, in any dimension, is the shadow of a {g:smooth} one. You can reach it with a finite number of {g:blow-ups}.
:::

For curves this was known in the 1800s. For surfaces it took until the 1930s. Heisuke Hironaka settled every dimension at once in a famously long paper, and received the Fields Medal in 1970.

## Why it is hard

In high dimensions, a blow-up can remove one bad point and leave others that look just as bad. Hironaka needed a careful way to measure "how singular" a shape is, so that the right blow-up always lowers the score. A score made of whole numbers cannot go down forever, so the process ends. It is the same kind of argument as the game in lesson 4.

In clock arithmetic (lesson 21) the question is still open from dimension 4 upwards.

::: precise
For a variety $X$ over a field of characteristic 0, there is a smooth variety $Y$ and a proper birational map from $Y$ to $X$ that is an isomorphism over the smooth part of $X$. It is a composition of blow-ups along smooth centres.
:::

::: quiz
What does a blow-up do to a point?
- [ ] Deletes it
- [x] Replaces it by all the directions through it
- [ ] Moves it to infinity
> Branches that pass through in different directions come apart.

What does "shadow" mean in the theorem?
- [x] Forgetting some coordinates of the smooth shape gives back the original
- [ ] The shape becomes darker
> In the picture, forgetting the height flattens the smooth curve onto the crossing one.
:::

::: recap
Singular points come from looking at a smooth shape from a bad angle. Enough blow-ups always reveal the smooth shape.
:::
