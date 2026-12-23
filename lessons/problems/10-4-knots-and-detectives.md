---
title: Knots and detectives
part: 10
blurb: How to prove that two things are different.
---
How do you show that two shapes are **not** the same? If you try for a long time without success, that proves nothing. You need a detective: a feature that does not change, however much you bend and pull. If the feature differs, the shapes differ.

With {g:knots} you can see this well. Can this loop be untied without cutting it?

::: demo px-knot
Give each arc a colour. At every crossing the three arcs must be all the same or all different.
:::

For a plain ring only one colour is possible, since it has just one arc. The trefoil can be coloured with **three** colours. When you move the string, this property never changes. So the trefoil cannot be untied.

::: theorem Three colours
If a {g:knot} can be coloured with {a:three colours} by this rule, it cannot be untied.
:::

Such features are called **invariants**. In 1999 Mikhail Khovanov invented a much finer one. It assigns to each knot not just a yes or no, but a whole structure of spaces.

What do knots have to do with four dimensions? A lot. A four-dimensional shape is built from pieces, and the pieces are glued along knots. That is why knot detectives can also say something about four-dimensional worlds. In four dimensions there are also the methods of **Simon Donaldson** from physics. In the 1980s he showed how wild it is there.

::: theorem Exotic four-dimensional space (1982–1987)
Ordinary {g:space of dimension 4} has {a:infinitely many} exotic versions. In every other dimension there is just one.
:::

::: precise
Khovanov homology categorifies the Jones polynomial. Taubes proved that there are uncountably many smooth structures on $ℝ^4$. The first came from combining work by Freedman and Donaldson.
:::

::: quiz
How do you prove that a knot cannot be untied?
- [x] With a feature that never changes and that the plain ring lacks
- [ ] By trying for a long time
> Failure is no proof.

What is special about dimension 4?
- [x] Only there does ordinary space have exotic versions
- [ ] Only there do spheres exist
> That made people suspect that the 4-sphere has some as well.
:::

::: recap
Whoever wants to show that things are different needs a feature that never changes. Knots and four-dimensional shapes are tested with related detectives.
:::
