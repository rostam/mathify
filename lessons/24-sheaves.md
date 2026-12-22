---
title: Gluing local knowledge
part: 6
blurb: Sheaves: how small, overlapping pieces of information become one big fact.
---
No single flat map shows the whole Earth properly. An atlas solves this with many small maps that overlap. You trust it because, wherever two maps overlap, they agree.

A {g:sheaf} is that idea made exact. It is a rule book that says which pieces of information live over each part of a shape, and how they fit together.

::: demo glue
Two people each measured part of a curve. Make their pieces agree on the overlap.
:::

## The two rules of a sheaf

- **Pieces that agree can be glued.** If two pieces match everywhere they overlap, there is a bigger piece containing both.
- **Glue leaves no choice.** There is only one such bigger piece.

Temperature on a map obeys these rules. If the French map and the German map agree along the border region, together they give one temperature map.

Not everything does. Take "the highest temperature on this map". Knowing the highest value on two maps does not give you two pieces of anything that could be glued.

::: theorem The gluing theorem
On every {g:variety}, and on every scheme, {a:functions} form a sheaf. Functions defined on small pieces that {a:agree on the overlaps} come from exactly one function on the whole.
:::

## Why anyone needed this

Lesson 19 told you that a closed curve has only dull functions defined everywhere: the constants. All the interesting functions live on *parts* of the shape. So to understand a shape you must keep track of every part at once, with all the overlaps. A sheaf is the filing system.

Jean Leray invented sheaves around 1945, while he was a prisoner of war in Austria. Jean-Pierre Serre brought them into algebraic geometry in 1955, and the subject has used them ever since.

::: precise
A sheaf $F$ on a space $X$ gives a set $F(U)$ for each open $U$, with restriction maps, such that compatible sections on an open cover glue uniquely. A scheme is a space with a sheaf of rings that locally looks like $Spec R$.
:::

::: quiz
Two pieces of a function disagree at one point of their overlap. Can they be glued?
- [ ] Yes, by taking the average
- [x] No
> A function has one value at each point. The pieces must agree everywhere they overlap.

Why look at functions on small parts of a closed curve?
- [x] Because the only functions on the whole curve are constant
- [ ] Because small numbers are easier
> The interesting ones have poles, so they are only defined on parts.
:::

::: recap
A sheaf keeps track of local information and says when it fits together into something global.
:::
