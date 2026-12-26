---
title: Maps for Earth and Moon
part: 6
blurb: One question of colouring, two globes, and no answer for over sixty years.
---
In the future every country on Earth has a colony on the Moon. On a map colony and mother country should have *the same* colour. And as always, neighbours need different colours, on Earth as well as on the Moon. How many colours do you need?

::: demo tg-moon
Eleven countries, on Earth and on the Moon. Between them all these borders occur, and nine colours are needed.
:::

Gerhard Ringel, whom you know from part 4, asked this in 1959. In the language of networks: a network is the union of *two* planar networks. How many colours does it need?

**Twelve are enough.** That is easy. Each layer has at most $3n - 6$ lines, so both together have fewer than $6n$. Hence there is always a dot with at most 11 neighbours. Colour as in lesson 8: remove, colour, put back.

**Eight are needed**, since eight dots that are all joined can be split between two layers. With nine dots this no longer works. Everybody believed eight was the answer. Then, in 1973, Thom Sulanke found the network in the figure, which needs *nine*.

::: theorem The state of the Earth–Moon problem
For {g:two layers} you sometimes need {a:nine} colours, and {a:twelve} are always enough. Whether the true number is {a:9, 10, 11 or 12} is {a:unknown}.
:::

Nothing has changed about these two numbers since. In September 2026 Stefan Szeider excluded one natural candidate for ten: networks in which among any three dots at least two are joined never need more than nine. A computer helped, and the calculation was checked with the proof language Lean.

The number of layers a network needs is called its {a:thickness}. It matters for circuit boards with several layers.

::: precise
The thickness is the smallest number of planar graphs whose union is $G$. $θ(K_n) = ⌊(n + 7)/6⌋$, except $θ(K_9) = θ(K_{10}) = 3$. Sulanke’s graph is the join of $K_6$ and $C_5$. Szeider: biplanar graphs with independence number at most 2 are 9-colourable (arXiv 2609.28102).
:::

::: quiz
Why are twelve colours always enough?
- [x] There is always a dot with at most eleven neighbours
- [ ] There are twelve months on the Moon
> Two planar layers together have fewer than six lines per dot.

What do we know about ten colours?
- [ ] They are always enough
- [x] It is unknown whether they are ever needed and whether they are always enough
> Between 9 and 12 everything is open.
:::

::: recap
For maps on Earth and Moon, between nine and twelve colours are needed. The exact number is unknown.
:::
