---
title: Plus is harder
part: 15
blurb: What was announced in 2026.
---
On 23 November 2026 two companies published proofs of Valiant's conjecture within a few hours: first Anthropic, then OpenAI. OpenAI says its result dates from 6 November.

::: theorem VP and VNP are different (announced in 2026)
There is no short way for {g:the permanent}. The number of steps grows faster than {a:$n^2$, $n^3$ or any other fixed power}.
:::

So one single sign really does make the difference between easy and hard.

## Cutting a net

How do you prove that **no** short way exists? You cannot try them all. OpenAI's later paper looks at formulas that are built like {g:nets}. At every knot of the net sits a table, and neighbouring knots must agree.

Every short way divides the net into two parts, again and again. The two parts can only agree across the {a:lines that are cut}. If few lines are cut, little needs to be shared. If many are cut, it becomes expensive.

::: demo px-net
Choose a net. How many lines must you cut to divide it into two large parts?
:::

A chain or a tree falls apart with one cut. **A square net does not**: the larger it is, the more lines you have to cut. How expensive that is, the paper measures with the same tool as for [tables](@3.5) and [sunflowers](@11.5): prices as distances.

## Has it been checked?

Both proofs have been checked by computer in Lean. Anthropic wrote when it published its proof that no human mathematician had checked it. OpenAI's exact numbers for the growth are not part of the check. Gil Kalai, Scott Aaronson and Lance Fortnow have commented on the result. By 23 December 2026 we found no complete review.

## What is still open

- **P or NP?** That is not decided by this. Puzzles allow tricks that formulas do not know.
- Does the work for the permanent really double with each row? Only a much slower growth is proved.

::: quiz
Is the question P or NP answered now?
- [x] No, only its sister for formulas
- [ ] Yes, both are the same question
> A separation of VP and VNP is a necessary step on the usual way, but not enough.

Why is the square net hard?
- [x] Every division into two large parts cuts many lines
- [ ] It has too many colours
> A tree falls apart with one cut.
:::

::: recap
According to two proofs from 2026 there is no short way for the permanent. So the plus sign is harder than the minus sign.
:::
