---
title: The doubling wall
part: 4
blurb: Why more computers do not help.
---
How would you solve the puzzle by brute force? Try every position of the switches. With 1 switch there are 2 positions, with 2 there are 4, with 3 there are 8. Each new switch **doubles** the work.

::: demo px-doubling
Add switches. How long does a fast computer need?
:::

With 30 switches it takes a second. With 60 it takes 36 years. With 90 it takes longer than the universe has existed. And real puzzles have thousands of switches.

A computer that is twice as fast lets you solve a puzzle with **one switch more**. That is all. This is why nobody can simply buy a way out.

::: theorem Doubling beats every power
If the work {a:doubles} with each new switch, it sooner or later passes $n^2$, $n^3$ and every other fixed {a:power of $n$}.
:::

So experts divide tasks into two kinds.

- **Fast**: the time grows like $n^2$ or $n^3$ or another fixed power. Such tasks remain possible when they grow.
- **Exponential**: the time doubles again and again. Such tasks hit a wall.

::: precise
Polynomial time means $O(n^c)$ for a fixed $c$. The class of such yes or no problems is called P.
:::

::: quiz
Your new computer is 1,000 times as fast. How many more switches can you handle?
- [x] About 10
- [ ] 1,000 times as many
> 2 to the power 10 is 1,024. Ten doublings eat up everything.

Which time counts as fast?
- [x] $n^3$
- [ ] $2^n$
> A fixed power grows, but it does not explode.
:::

::: recap
Trying everything doubles the work with each switch. Faster computers hardly help against doubling.
:::
