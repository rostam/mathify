---
title: Adding loops
part: 2
blurb: The fundamental group turns walks into algebra.
---
You can do something with {g:loops} that you cannot do with holes: you can walk one *after* another. The result is again a loop. So loops can be combined, much as numbers can be added.

::: demo addloops
Choose two walks round the hole. The result is the walk you get by doing both.
:::

Loops that slide into each other count as equal. With that agreement, the loops from a fixed starting point follow neat rules.

- There is a **zero**: stay where you are.
- Every loop has an **opposite**: walk it backwards. Doing both can be pulled in to nothing.
- **Grouping does not matter**: first two then one, or one then two.

A collection with these three rules is called a {a:group}. Groups are among the best understood objects in algebra. This one is called the {a:fundamental group} of the shape. Henri Poincaré introduced it in 1895.

::: theorem The fundamental group
The {g:loops} of a shape, up to sliding, form a {a:group}. Shapes of the same homotopy type have {a:the same group}. For the circle, it is {a:the whole numbers} with ordinary addition.
:::

## A first collection

- Sphere: only the zero loop. The group is trivial.
- Circle, thick ring, Möbius band: the whole numbers, ℤ.
- Doughnut: pairs of whole numbers. One counts turns round the ring, the other turns through the hole.
- Figure eight: something wilder, which we study in lesson 10.

Look at what we have gained. The sphere and the doughnut are different, and now there is a *reason* written in algebra: one group is trivial, the other is not.

## A machine that also translates maps

The best feature is hidden. If you have a map from one shape to another, loops are carried to loops, and sums to sums. So maps between {g:shapes} become maps between {a:groups}. Whole pictures can be translated, and impossible pictures are caught by impossible algebra. Lesson 12 does exactly this.

::: precise
$π_1(X, x)$ is the group of homotopy classes of loops based at $x$. It is a functor from pointed spaces to groups. For path-connected $X$ the choice of $x$ does not matter up to isomorphism.
:::

::: quiz
Which loop is the opposite of a given loop?
- [x] The same loop walked backwards
- [ ] A loop on the other side of the hole
> Going out and coming back the same way can be pulled in to nothing.

What is the fundamental group of a sphere?
- [ ] The whole numbers
- [x] Trivial: only the zero loop
> Every loop on a sphere can be pulled in.
:::

::: recap
Loops can be combined, so they form a group. That group is an invariant made of algebra.
:::
