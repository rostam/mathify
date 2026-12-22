---
title: Forces are curvature
part: 6
blurb: The geometry behind light, magnets and the atomic nucleus.
---
In lesson 15 you carried an arrow around a loop, and it came home turned. Now let every point of space carry something more abstract: a small dial. To compare dials at different places you need a rule for carrying their settings along a path. Such a rule is called a {a:connection}. When a dial comes home from a loop changed, the connection has {a:curvature}.

Physicists found that this is what a force is. For electricity and magnetism, the dial is a circle, and the {a:curvature is the electromagnetic field}. For the forces in the atomic nucleus, the dial is a larger Lie group. The equations were written down by Chen Ning Yang and Robert Mills in 1954.

::: demo dials
Carry a dial once around the ball. Does it fit when it comes back?
:::

## Only whole numbers fit

On a closed surface the total curvature of such a family of dials is not arbitrary. When the last dial meets the first, they must agree. So the total is a whole number of turns, and a whole number cannot drift.

::: theorem Chern’s Theorem (1944–46)
Certain {a:totals of curvature} over a {g:closed world} depend only on {g:how the family is twisted}, not on the connection chosen. With the right scale, they are {a:whole numbers}.
:::

For the arrows on a surface, this is the Gauss–Bonnet theorem. Shiing-Shen Chern extended it to every even dimension. The whole numbers, called {a:Chern numbers}, appear in laboratories today: they set the electrical conductance in certain thin materials so exactly that it is used as a standard.

## Physics pays back

In 1983 Simon Donaldson used the Yang–Mills equations to study 4-dimensional worlds. He looked at the space of all solutions, and it showed him features of the world that no one had been able to see before. It led to the discovery that 4-dimensional flat space has endlessly many different kinds of calculus.

::: precise
For a complex line bundle with connection of curvature $F$, the form $iF/2π$ represents the first Chern class, and its integral over a closed surface is an integer.
:::

::: quiz
What is the electromagnetic field in this picture?
- [x] The curvature of a rule for carrying dials
- [ ] The number of dials
> Go round a small loop: how far the dial has turned is the field strength inside.

Why can a Chern number not change slowly?
- [ ] It is too large
- [x] It is always a whole number
> The same argument as for winding numbers.
:::

::: recap
A force is the curvature of a rule for carrying dials. Added up over a closed world, it gives whole numbers.
:::
