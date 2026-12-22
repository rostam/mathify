---
title: When order matters
part: 2
blurb: The figure eight, the doughnut, and van Kampen’s rule for gluing.
---
For numbers, 2 + 3 and 3 + 2 are the same. Is it the same for {g:loops}? Compare two shapes that both have two basic loops, $a$ and $b$.

::: demo words
Build a walk. First on the figure eight, then on the doughnut.
:::

On the {g:figure eight}, the walk "a, then b" cannot be slid into "b, then a". Each walk is a {a:word}, and only a step followed at once by its reverse can be cancelled. This is called a {a:free group}.

On the {g:doughnut}, the two orders are equal. The reason is the sheet between the loops. The rim of the doughnut's square reads $a b a^{-1} b^{-1}$. A rim of a filled square can be pulled in across the square. So that word is nothing, which is the same as saying $ab = ba$.

## The recipe

This works in general. Build a shape from loops and sheets.

- Each **loop** gives a {a:letter}.
- Each **sheet** gives a {a:rule}: the word along its rim equals nothing.

::: theorem Van Kampen’s Theorem
If a {g:shape} is made of two overlapping pieces, and the overlap is in one piece, then its {a:group} is made by {a:joining the groups} of the pieces, and declaring that loops in the overlap count as equal in both.
:::

So you can cut a complicated shape into easy ones and assemble the answer.

## Any group at all

Read the recipe backwards. Write down *any* letters and *any* rules. Take one loop for each letter, attach one sheet for each rule, and you have a shape with that group. **Every group is the group of some shape.**

This has a sobering consequence. It is known that no computer program can decide, for every list of rules, whether the group is trivial. So no program can decide, for every shape, whether all its loops can be pulled in.

::: precise
If $X$ is the union of path-connected open sets $U$ and $V$ with path-connected intersection, then $π_1(X)$ is the pushout, or amalgamated free product, of $π_1(U)$ and $π_1(V)$ over $π_1(U ∩ V)$.
:::

::: quiz
On the figure eight you walk $a$, then $b$, then $b$ backwards, then $a$ backwards. What is left?
- [x] Nothing
- [ ] $ab$
> First $b$ cancels with its reverse, and then $a$ does.

What does gluing in a sheet do to the group?
- [ ] It adds a letter
- [x] It adds a rule
> The rim of the sheet can now be pulled in, so that word becomes trivial.
:::

::: recap
Loops are letters, sheets are rules. With van Kampen's theorem you can write down the group of almost anything you can build.
:::
