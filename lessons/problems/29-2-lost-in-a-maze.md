---
title: Lost in a maze
part: 29
blurb: Stagger to the exit.
---
You are standing in {g:a maze}, without a map and without a pencil. You cannot even remember where you have been. What do you do? **Choose a way at random at each crossing.**

::: demo px-maze
Let the walker go. Will it find the exit?
:::

It looks foolish, but it works. You will certainly reach the exit, and it does not even take terribly long.

::: theorem Random walks find the way (Aleliunas, Karp, Lipton, Lovász and Rackoff, 1979)
In a maze with {g:$n$ places and $m$ passages}, a random walk visits every place after {a:at most $2m(n − 1)$ steps} on average.
:::

For a maze with 100 places and 120 passages that is at most about 24,000 steps. In most mazes it is far quicker. The walker remembers **nothing at all**.

The method needs no memory, but it needs luck. With bad luck it takes longer. Could one also find the way for certain, with just as little memory?

::: precise
In the long run a random walk on a connected graph uses each edge equally often in each direction. So it returns to a place with $d$ passages after $2m/d$ steps on average. Walking round a spanning tree gives the bound.
:::

::: quiz
What must the random walker remember?
- [x] Nothing about its way
- [ ] All the places it has visited
> At each crossing it simply throws the dice again.

How long does it take at most on average?
- [x] About twice the product of passages and places
- [ ] For ever
> It is certain that it gets there at some point.
:::

::: recap
Whoever chooses at random at each crossing finds the way out of every maze. No memory is needed, only luck and patience.
:::
