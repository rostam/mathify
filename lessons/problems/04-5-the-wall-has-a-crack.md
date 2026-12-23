---
title: The wall has a crack
part: 4
blurb: What was announced in October 2026.
---
On 26 October 2026 OpenAI published a method that is faster than the hypothesis allows. On the same day Anthropic announced that its AI model had found one as well. Experts had not expected it.

::: theorem The hypothesis is false (announced in 2026)
There is a method for {g:3-SAT} whose time grows more slowly than {a:$b^n$} for every $b$ larger than 1.
:::

How is that possible? The method does not search. It **counts** all solutions, and it does so with a detour.

1. Turn the wishes into a formula. It gives 1 for a solution and 0 otherwise. Adding up all positions gives the number of solutions.
2. Blur the formula with a dial $T$. At $T = 0$ it is the original. At other values the switches fall into small groups that can be added up **separately**, so that you no longer have to go through all positions together.
3. The result is a curve in $T$. If you know enough of its points, the whole curve is fixed. Then you can read off its value at $T = 0$, although you never calculated there.

::: demo px-recover
You know the curve only at the marked places. How many do you need to find its height at 0?
:::

## What it does not mean

**It is not a fast method.** The wall has a crack, but it is still a wall. Time grows a little more slowly than by doubling, and the gain only shows for unimaginably large puzzles. No password is in danger. And the question P or NP remains open.

## Has it been checked?

The method has been checked by computer in Lean, with a slightly weaker time limit. Noam Mazor and Rafael Pass have written a separate and simpler proof. A group led by the authors of the hypothesis is examining the work.

## What is still open

- Is there a truly fast method? That is P or NP.
- Which of the hundreds of theorems built on the hypothesis can be saved?

::: quiz
How does the new method get its answer at 0?
- [x] It calculates elsewhere and follows the curve back
- [ ] It tries all positions
> A curve of known degree is fixed by enough of its points.

Is P equal to NP now?
- [x] That is still open
- [ ] Yes
> The new method is far from fast.
:::

::: recap
3-SAT can be solved a little faster than the hypothesis allowed, by counting along a detour. The method is not practical, and P or NP stays open.
:::
