---
title: A tiny notebook
part: 29
blurb: How much must one remember?
---
Now we count {a:memory}. If the maze has a million places, you can write down {g:your present place} with only {a:20 digits} of 0 and 1. For that is enough to tell a million things apart.

If, on the other hand, you wanted to tick off **all visited places**, you would need a million ticks.

::: demo px-notebook
Choose the size of the maze. Compare the two notebooks.
:::

A calculation that needs only a notebook of the first kind uses {a:logarithmic} memory. It can remember a few places and count a little, but no more. It is as if you were to search the whole internet with a note the size of a stamp.

::: theorem Room for a few numbers
To tell {g:$n$ places} apart one needs only {a:about $log_2 n$} digits of 0 and 1.
:::

The class of tasks that can be solved in this way without luck is called L. If the dice are allowed, and small errors too, it is called BPL. Clearly BPL can do at least as much as L. **Can it do more?**

::: precise
L contains the problems decidable with $O(log n)$ bits of work space. For BPL one may toss coins, must finish within polynomial time, and the answer must be right with probability at least 2/3. RL allows errors on one side only.
:::

::: quiz
How many digits of 0 and 1 are needed for a million places?
- [x] 20
- [ ] A million
> 2 multiplied by itself 20 times is a little more than a million.

What is BPL?
- [x] Tasks for a tiny memory with dice
- [ ] Tasks for a very large memory
> The dice are the only difference from L.
:::

::: recap
With a tiny notebook one can remember only a few places. We ask whether dice help such a computer.
:::
