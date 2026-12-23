---
title: Good enough
part: 5
blurb: How close to perfect can a fast method get?
---
If a task is too hard to solve perfectly, perhaps an *almost* perfect solution will do. Computer scientists ask: **how close can a fast method get, guaranteed?**

Here is the classic example. Divide a group of people into two teams, so that as many friends as possible are in *different* teams. This is called **Max-Cut**.

::: demo px-cut
Tap the dots to change their team, or let the computer improve step by step.
:::

A very simple method: toss a coin for each person. Then each friendship is split with a chance of one half. So on average you split half of all of them, without thinking at all.

::: theorem The coin guarantee
Random teams split, on average, {a:half} of all links of a {g:network}. So a fast method can always reach at least 50 per cent of the best.
:::

Can a fast method guarantee more? For almost twenty years nobody could do better than about a half. Then, in 1994, came a beautiful idea from geometry. You will meet it in the next lesson.

And here the unique games enter. It turned out that the conjecture decides, for a great many tasks, **exactly where the limit lies**. That is why it is so important.

::: precise
A $c$-approximation algorithm for Max-Cut returns, in polynomial time, a cut with at least $c$ times the maximal number of edges.
:::

::: quiz
What does a coin toss achieve on average?
- [x] Half of the links are split
- [ ] All links are split
> Two people land in different teams with a chance of one half.

What does an approximation guarantee?
- [x] A certain share of the best result, every time
- [ ] The best result
> It gives up perfection and gets speed and safety in return.
:::

::: recap
For hard tasks one looks for fast methods with a guarantee. For dividing a network, a coin toss already reaches half.
:::
