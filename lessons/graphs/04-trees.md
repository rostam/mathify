---
title: How many trees are there?
part: 1
blurb: Cayley’s formula and a secret code for trees.
---
A {g:tree} is a network in one piece without any loop. It is the cheapest way to connect things: remove one line, and it falls apart.

Take $n$ towns with names. In how many ways can you connect them as a tree? For 3 towns there are 3 ways, depending on which one is in the middle. For 4 towns there are 16, for 5 there are 125.

::: theorem Cayley’s Formula
There are {a:$n^{n-2}$} different {g:trees} on $n$ dots with names.
:::

So for 10 towns there are exactly 100 million. The formula is named after Arthur Cayley, who wrote about it in 1889. Carl Wilhelm Borchardt had proved it in 1860.

## A code for every tree

In 1918 Heinz Prüfer found a proof that you can carry out with a pencil. It turns each tree into a short string of numbers.

1. Find the dot with the smallest number that has only one line.
2. Write down its *neighbour*, and rub out the dot.
3. Repeat until two dots are left.

::: demo prufer
Choose how many dots there are, then draw a tree at random.
:::

The code has $n - 2$ places, and each place holds a number from 1 to $n$. Every code belongs to exactly one tree, and you can get the tree back from the code. So there are as many trees as codes: $n$ choices for each of the $n - 2$ places.

It is a beautiful way to count: do not count the things themselves, but match them with something that is easy to count.

::: precise
The Prüfer correspondence is a bijection between labelled trees on ${1, …, n}$ and sequences in ${1, …, n}^{n-2}$. A vertex of degree $d$ appears $d - 1$ times.
:::

::: quiz
How many trees are there on 6 named dots?
- [x] $6^4 = 1296$
- [ ] $4^6 = 4096$
> The formula is n to the power n − 2.

A dot never appears in the code. What do you know about it?
- [x] It has only one line
- [ ] It is in the centre
> A dot of degree d appears d − 1 times.
:::

::: recap
There are $n^{n-2}$ trees on $n$ named dots. Prüfer's code turns each of them into a short list of numbers.
:::
