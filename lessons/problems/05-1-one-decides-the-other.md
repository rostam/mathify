---
title: When one answer decides the next
part: 5
blurb: The gentlest puzzle there is.
---
Imagine friends sitting around a table. Each picks one of five colours. Between neighbours there is a rule, for example: "your colour is two further along the colour wheel than mine".

These rules are special. **If you know one side, you know the other.** Nothing is left to choose. Such puzzles are called **unique games**.

::: demo px-chain
Choose the first colour. The rules decide the rest. Does the circle close?
:::

If the rules fit together, every start works. If they do not, no start works, and at least one rule must be broken.

Compare this with the wishes from [the course on puzzles](@4.1). There, one switch leaves many ways open. Here everything follows. So a unique game looks harmless.

::: theorem Perfect games are easy
If all rules of a {g:unique game} can be kept at once, a solution can be found {a:quickly}.
:::

Why? Try each colour for the first person. The rules then decide everybody else. With five colours there are five attempts, and that is all.

So where is the problem? It starts as soon as things are only *almost* perfect.

::: precise
A unique game is a graph with an alphabet of $k$ labels and a permutation of the labels on every edge. Its value is the largest fraction of edges that a labelling can satisfy.
:::

::: quiz
What makes a rule unique?
- [x] One side decides the other
- [ ] There is only one rule
> For each colour on the left there is exactly one that fits on the right.

How many starts must you try with five colours?
- [x] At most five
- [ ] Very many
> The first choice decides everything else.
:::

::: recap
In a unique game each answer decides its neighbours. If everything fits, a solution is quickly found.
:::
