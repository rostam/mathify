---
title: Free choice
part: 5
blurb: What networks, planes and arrows have in common.
---
You choose lines of a network, one after the other, so that no round trip appears. At some point nothing more can be added. Try it several times, each time differently!

::: demo ac-free
Tap the yellow dots. Then change to the plane and do the same with points.
:::

You always get stuck at the *same* number. And with points of a plane, where no three may lie on one line, it is the same again: 3 every time. You can never end up in a dead end where you chose badly at the start.

In 1935 Hassler Whitney asked what is behind it. He threw away everything about lines and points and kept only the bare rules of *independence*. The result is called a {g:matroid}.

::: theorem The Exchange Rule
Take {g:two independent choices}, one larger than the other. Then the smaller one can be {a:enlarged by something from the larger one} and stays independent.
:::

Whoever has this rule has a matroid. Then all full choices have {a:the same size}. That is the {a:rank}.

This also has a practical side. Each thing costs something, and you want the cheapest full choice. Just be *greedy*: always take the cheapest thing that is still allowed. In a matroid this always gives the best result. And the reverse holds too: if greed always works, for any prices, then there is a matroid behind it. Laying cables between towns works exactly like this.

Most matroids do not come from any drawing with points and lines at all, over any kind of numbers. They are like geometries without a space. Until recently it was thought that one could hardly prove deep things about them. The next lesson tells how this changed.

::: precise
A matroid is a finite set $E$ with a nonempty family $I$ of subsets, closed under taking subsets, that satisfies the exchange axiom. Examples: linearly independent columns of a matrix, forests of a graph. Nelson proved in 2018 that asymptotically almost all matroids are not representable over any field.
:::

::: quiz
What do all full choices in a matroid have in common?
- [x] They have the same size
- [ ] They contain the same things
> This follows from the exchange rule. The smaller of two could still be enlarged.

When does being greedy surely lead to the best result?
- [x] When the choices form a matroid
- [ ] Always
> When packing a rucksack, for example, greed can go wrong.
:::

::: recap
A matroid describes what independence means, for lines in networks, points in planes and arrows in space. There greed leads to the goal.
:::
