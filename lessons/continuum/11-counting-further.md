---
title: Counting beyond infinity
part: 3
blurb: What comes after all whole numbers? One more.
---
Up to now we asked *how many*. There is a second kind of number, which tells the *place in a queue*: first, second, third. What comes after all of them?

::: demo cx-ordinals
Each post stands for a place in the queue. The queues get longer and longer, although they fit on the screen.
:::

Imagine an endless queue at a counter. Everyone has a place 1, 2, 3 and so on. Now someone arrives who has to wait until *all* of them have been served. Their place is called {g:$ω$}, "omega", the last letter of the Greek alphabet. The next has place $ω + 1$, then $ω + 2$. After another endless row comes $ω · 2$, then $ω · 3$, and at some point $ω · ω$. It never stops.

These places are called {g:ordinal numbers}. They have one property that makes them so useful: {g:you can only go down finitely often}. From $ω$ you can step down to a million or to a billion, but it must be a definite number, and from there you get to the end.

::: theorem No endless way down
In a {g:queue of this kind}, every {g:non-empty group} has a {g:first member}. So every way down {a:ends after finitely many steps}.
:::

Now a surprise. A queue of length $ω + 1$ is *longer*, but it does not have *more* members. By the hotel trick, both have {a:$ℵ_0$}. All queues in the figure can be made with the same whole numbers, just lined up differently. Length and size part ways here.

::: precise
A well-order is a linear order in which every non-empty subset has a least element. Ordinals are the order types of well-orders. $ω$, $ω + 1$, $ω · 2$, $ω^2$, $ω^ω$ and $ε_0$ are different ordinals, all countable.
:::

::: quiz
Which queue has more members: $ω$ or $ω + 5$?
- [x] Both have the same number
- [ ] The second one
> It is longer, but the hotel trick pairs them off.

You stand at place $ω$ and keep going down. What happens?
- [ ] You can go on forever
- [x] After finitely many steps you reach the front
> Your first step already takes you to a finite number.
:::

::: recap
Ordinal numbers go on after infinity. They measure the length of queues, not the number of members.
:::
