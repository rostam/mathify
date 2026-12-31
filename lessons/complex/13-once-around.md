---
title: Once around
part: 3
blurb: A sum that counts how often a path goes round a point.
---
Why does $1/z$ give the number $2πi$? Take a circle around zero. Each small step is at a right angle to the direction in which you stand. Divide the step by your position, and you get $i$ times the small angle by which you have moved on. Add up all the angles, and you have a full turn: {a:$2π$}. Times $i$, done!

For any other loop it works too. When you walk outwards for a moment, you walk inwards again later. That cancels. What stays is the angle.

::: demo ca-winding
Move the dot into the different regions. The shade says how often the curve goes round them.
:::

::: theorem The Winding Number
Divide the integral of {a:$1/(z - a)$} along a {g:closed path} by {a:$2πi$}. The result is always a {a:whole number}: it says {g:how often the path goes round the point $a$}.
:::

Is that not strange? You add up countless crooked little numbers, and at the end you get exactly 1, or 2, or −1. A minus means clockwise.

The number does not change if you move the dot a little. It is a whole number, and it cannot move “a little”. Only when the dot crosses the line does it jump by one.

## Inside or outside?

How does a drawing program know which part of a tangled outline to fill with colour? It works out the winding number. If it is not zero, the point is inside. This rule is part of every font and every drawing standard.

A dog on a leash that is tied to a tree is another good picture. However it runs about, when it comes home you can read from the leash how many times it has gone round the tree. In topology this one number describes *all* loops in a plane with a hole. More on it is in the course on [algebraic topology](algebraic-topology.html).

::: precise
$n(γ, a) = (1/2πi) ∮_γ dz/(z - a) ∈ ℤ$ for closed $γ$ not passing through $a$. It is constant on the components of the complement of $γ$ and zero on the unbounded one. It gives the isomorphism $π_1(ℂ − {a}) = ℤ$.
:::

::: quiz
A loop goes round a point twice to the left and once to the right. What is its winding number?
- [ ] 3
- [x] 1
- [ ] 2
> Two minus one.

What is the winding number of a point far outside?
- [x] 0
- [ ] 1
> From far away you see the whole loop in one small direction. The angle goes there and back.
:::

::: recap
The integral of $1/(z - a)$ along a loop is $2πi$ times the number of rounds about $a$.
:::
