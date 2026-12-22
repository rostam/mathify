---
title: How often did you go round?
part: 2
blurb: The winding number, and a proof that every equation has a solution.
---
A dog on a long lead runs round and round a post, back a little, then round again. How often is the lead wrapped round the post in the end? That count is the {a:winding number}.

::: demo winding
Drag the points. What makes the number change?
:::

Turns one way count as plus, turns the other way as minus. However wildly you deform the loop, the number stays the same. It jumps only at the moment when the loop passes across the post.

::: theorem Winding numbers tell all
Two {g:loops} around a post can be slid into each other, never touching the post, exactly when they have {a:the same winding number}.
:::

So all possible loops, with all their wiggles, are described by {a:whole numbers}. An infinite mess has become a list: … −2, −1, 0, 1, 2 …

## Why it cannot change slowly

The winding number is a whole number. A tiny movement of the loop can only make a tiny change. But a whole number cannot change by a tiny amount: it either jumps by at least 1 or stays put. So it stays put.

This little argument appears everywhere in topology. **Whole numbers cannot drift.**

## A famous use

The winding number proves that every polynomial equation has a solution among the complex numbers. Let $x$ walk round a huge circle. In an equation of degree 3 the value then winds 3 times around zero. Shrink the circle to a point, and the value stands still: winding 0. To get from 3 to 0 the loop must cross zero, and there you have a solution. The [geometry course](05-fundamental-theorem-of-algebra.html) looks at this theorem from the other side.

::: precise
For a closed curve in the plane that avoids 0, the winding number is the total change of angle divided by $2π$. It gives an isomorphism from the fundamental group of the punctured plane to the integers.
:::

::: quiz
You go 5 times round clockwise and then 3 times anticlockwise. How far are you wound?
- [ ] 8 times
- [x] 2 times clockwise
> The turns cancel: 5 − 3 = 2.

When can the winding number of a moving loop change?
- [ ] When the loop gets longer
- [x] Only when it passes over the post
> Between such moments it is a whole number that moves without jumps, so it is constant.
:::

::: recap
The winding number counts turns with direction. It cannot drift, so it is a perfect label for loops around a hole.
:::
