---
title: Machines that do not stop
part: 9
blurb: What no computer can ever do.
---
To show that there is a recipe, you write it down. But how do you show that there is **none**? For that you must first say what a recipe is. Alan Turing did so in 1936. A recipe is what a computer can carry out.

And straight away he found a task that no computer can solve: **will a given program ever stop?**

::: demo px-stop
Choose a start. If the number is even, halve it. If it is odd, take three times the number plus 1. Does it stop at 1?
:::

This little program has stopped for every number tried so far. Whether it always stops, nobody knows. So even tiny programs can be mysterious.

::: theorem Turing's Theorem (1936)
There is no {a:program} that can tell for every {g:program} whether it will ever stop.
:::

The proof is a trick. Suppose there were such a fortune teller. Then build a program that asks the fortune teller about *itself* and does the opposite. If the answer is "it stops", it runs for ever. If the answer is "it runs for ever", it stops. Either way the fortune teller is wrong. So there is none.

This does not depend on the speed of computers. It is a limit of thinking in recipes.

::: precise
The halting problem is undecidable. It is recursively enumerable: one can list all programs that halt, but not all those that do not.
:::

::: quiz
What does the trick program do?
- [x] The opposite of what was predicted for it
- [ ] It counts to infinity
> So every prediction about it is wrong.

Would a faster computer help?
- [x] No, the limit holds for all computers
- [ ] Yes, much faster
> The proof does not mention speed at all.
:::

::: recap
No program can tell for every program whether it will stop. There are clear questions without any recipe.
:::
