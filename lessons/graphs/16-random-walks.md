---
title: The wanderer
part: 3
blurb: Step to a random neighbour, again and again.
---
A wanderer stands on a dot. At each tick of the clock they step to a neighbour chosen at random. Where will they be after a long time?

::: demo walker
Take more steps. The darker the dot, the more likely the wanderer is there.
:::

::: theorem The wanderer forgets
In a {g:network in one piece} that is {g:not split into two teams}, the {a:chance of being at a dot} settles down to a fixed value. It is {a:proportional to the degree} of the dot, and the starting point does not matter.
:::

So a dot with twice as many lines is visited twice as often.

If there are two teams, the wanderer changes sides at every step. Then you can always tell the side from the clock. If they sometimes pause, the theorem holds again.

## How long does it take?

That is decided by the spectrum. The step table has the largest eigenvalue 1. The *second* one tells how fast the past is forgotten. If it is 0.5, the memory halves with each step. If it is 0.999, forgetting takes thousands of steps.

This is how you shuffle cards. Each order of the cards is a dot, and each shuffle is a step. For ordinary riffle shuffles, about seven are enough, as Dave Bayer and Persi Diaconis showed in 1992.

## Wandering and electricity

The wanderer and the current are two views of one thing.

::: theorem The Commute Time Theorem (1989)
The average number of steps {g:from A to B and back} is {a:twice the number of lines times the resistance} between A and B.
:::

::: precise
The walk has transition matrix $P = D^{-1}A$ and stationary distribution $π_i = d_i/2m$. The commute time between $a$ and $b$ is $2mR(a, b)$.
:::

::: quiz
Dot A has 6 lines and dot B has 2. How often is the wanderer at A compared with B, in the long run?
- [x] Three times as often
- [ ] Equally often
> The share is proportional to the degree.

What does an eigenvalue very close to 1 mean, next to the 1 itself?
- [ ] The wanderer forgets quickly
- [x] The wanderer takes a long time to get everywhere
> There is probably a narrow passage somewhere.
:::

::: recap
A random walk forgets where it started. How quickly it does so can be read from the second eigenvalue.
:::
