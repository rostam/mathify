---
title: The reflection trick
part: 1
blurb: Counting the good ones is hard. So count the bad ones.
---
Back to the mountain ranges of lesson 1. How many are there with 10 strokes up and 10 strokes down? Drawing them all is hopeless. But there is a trick with a mirror.

::: demo ac-reflect
Go through some paths. As soon as one goes below the ground, its mirror image appears.
:::

First count *all* paths with $n$ strokes up and $n$ down, also those that dive below the ground. That is easy: choose which of the $2n$ strokes go up.

Now take a bad path. At some point it touches the dashed line one step below the ground for the first time. From there on, {g:reflect} the rest in this line. Every up becomes a down and vice versa. The new path ends two steps *below* the ground. And from each path that ends there, you can get back to a bad path by reflecting again. So this is a perfect pairing!

The paths that end two steps below the ground are again easy to count, for they simply have one stroke more down than planned.

::: theorem The Catalan Numbers
The number of {g:mountain ranges} with $n$ strokes up and $n$ down is {a:all paths minus the bad ones}. That is the number of all paths divided by {a:$n + 1$}.
:::

For $n = 1, 2, 3, …$ you get {a:1, 2, 5, 14, 42, 132, 429, …}. These {a:Catalan numbers} are among the most common guests in all of mathematics. In 2015 Richard Stanley published a book with *214* different collections that they count, from handshakes across a round table to stacks of coins.

They will come back in this course at least three times: with boxes (lesson 11), with lines in space (lesson 21) and with patterns of numbers (lesson 31).

::: precise
$C_n = (2n)!/(n!n!) - (2n)!/((n+1)!(n-1)!) = (2n)!/(n!(n+1)!)$. The generating function $C(x)$ satisfies $C = 1 + xC^2$.
:::

::: quiz
From where on is a bad path reflected?
- [x] From its first step below the ground
- [ ] From the start
> The first bad step can be found again after reflecting. That makes the pairing perfect.

For $n = 4$ there are 70 paths in all, and 56 of them are bad. How many mountain ranges are there?
- [x] 14
- [ ] 35
> 70 − 56 = 14, and that is also 70 : 5.
:::

::: recap
A mirror pairs the bad paths with others that are easy to count. What is left are the Catalan numbers 1, 2, 5, 14, 42.
:::
