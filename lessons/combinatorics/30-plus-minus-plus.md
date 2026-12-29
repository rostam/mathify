---
title: Plus, minus, plus
part: 6
blurb: How counting small tables led to ice, and to a proof with 88 helpers.
---
Fill a square with the numbers 1, 0 and −1, so that each row and each column adds up to 1. In addition the signs must take turns: after a 1 the next number that is not zero is a −1, and then again a 1.

::: demo ac-signs
Go through the tables. How many are there of each size?
:::

There are {a:1, 2, 7, 42, 429, 7436 …} William Mills, David Robbins and Howard Rumsey came upon these tables around 1980, while looking at an old method for determinants by Charles Dodgson. You know him as Lewis Carroll, the author of *Alice in Wonderland*. They found a formula that always fitted, but no proof.

::: theorem The Alternating Sign Matrix Theorem (Zeilberger, 1996)
The number of {g:tables with alternating signs} of size $n$ is {a:$1! · 4! · 7! · … · (3n - 2)!$} divided by {a:$n! · (n + 1)! · … · (2n - 1)!$}
:::

Doron Zeilberger’s proof was so intricate that he had it checked by 88 people and one computer. Each helper got one small piece.

Shortly afterwards Greg Kuperberg found a much shorter way, and it came from *physics*. Draw a water molecule at every place of a square grid of ice. Each hydrogen atom lies between two oxygen atoms and has to decide which one it belongs to. There are six ways to arrange a molecule. If you translate four of them into 0 and the other two into 1 and −1, you get exactly these tables! Physicists had long known how to calculate with this *square ice*.

One riddle is left. The same numbers count certain very symmetric stacks of cubes from the last lesson. The formulas agree, so there are equally many. But for more than forty years people have been looking for a simple {g:pairing} between tables and stacks. Remember lesson 1: knowing *that* two numbers agree is not the same as knowing *why*.

::: precise
$A(n) = ∏ (3k + 1)!/(n + k)!$ over $k = 0, …, n - 1$. The same number counts totally symmetric self-complementary plane partitions in a $2n$-cube (Andrews, 1994) and descending plane partitions with parts at most $n$. Kuperberg used the Izergin–Korepin determinant of the six-vertex model.
:::

::: quiz
What are the tables without any −1?
- [x] Shuffles: one 1 in each row and column
- [ ] They do not exist
> So there are $n!$ of them. For $n = 3$ only one further table is added.

Where did the short proof come from?
- [x] From a model of ice in physics
- [ ] From a computer search
> The six arrangements of a molecule correspond to 1, −1 and four kinds of 0.
:::

::: recap
Tables with alternating signs have a beautiful counting formula. A proof came from the physics of ice, and a simple pairing with stacks of cubes is still being sought.
:::
