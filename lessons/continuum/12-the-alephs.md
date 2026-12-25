---
title: The ladder of infinities
part: 3
blurb: Which size comes directly after the smallest infinity?
---
The whole numbers can be lined up in very many ways: as $ω$, as $ω + 1$, as $ω · 2$, as $ω · ω$. Now take {g:all the queue lengths} that you can make in this way. How many are there?

Cantor proved that there are *more* than $ℵ_0$. And there is no smaller size above $ℵ_0$. So this is the next size. It is called {a:$ℵ_1$}, "aleph one".

::: demo cx-alephs
Climb the ladder. What does each rung mean?
:::

Why are there more than $ℵ_0$? Suppose you could list all these queue lengths. Then put all these queues one behind the other. The result would be a queue made of whole numbers that is longer than every one in the list. But the list was supposed to contain all of them.

In the same way you go on: from all queues that can be made with $ℵ_1$ members you get {a:$ℵ_2$}, then {a:$ℵ_3$}, and so on.

::: theorem The ladder (Cantor)
After every {a:size $ℵ_n$} there is a {a:next one, $ℵ_{n+1}$}, with {g:nothing in between}. The ladder never ends.
:::

Does every collection stand somewhere on this ladder? In 1904 Ernst Zermelo proved: yes, provided you may make infinitely many choices at the same time. That is the famous {g:axiom of choice}. Then every collection can be lined up in a queue, even the points of a line. But nobody can say *what* this queue looks like.

::: precise
$ℵ_1$ is the cardinality of the set $ω_1$ of all countable ordinals. Every countable subset of $ω_1$ is bounded. $ℵ_{α+1}$ is the successor cardinal of $ℵ_α$. By the well-ordering theorem (equivalent to the axiom of choice) every infinite cardinal is an aleph.
:::

::: quiz
What is $ℵ_1$?
- [x] The next size after the whole numbers
- [ ] The number of points of a line
> Whether that is the same is precisely the continuum hypothesis!

What do you need in order to line up all points of the line in a queue?
- [x] The axiom of choice
- [ ] A fast computer
> It says that such a queue exists, but does not show you one.
:::

::: recap
The infinite sizes form a ladder $ℵ_0, ℵ_1, ℵ_2, …$ with nothing between the rungs.
:::
