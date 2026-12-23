---
title: The greedy way
part: 21
blurb: Always take the largest piece.
---
In 1202 Leonardo of Pisa, known as Fibonacci, described a method that everybody can carry out: **take the largest unit fraction that fits. Then do the same with the rest.**

For 4/5 the largest is 1/2, and 3/10 remains. The next is 1/4, and 1/20 remains. Done: {a:4/5 = 1/2 + 1/4 + 1/20}.

::: demo px-greedy
Choose a fraction and watch the greedy method. How large do the numbers become?
:::

Does this always come to an end? Yes. After each step the number {g:on top} of the remaining fraction is smaller than before. In our example it goes 4, 3, 1. Whole numbers cannot fall for ever, so at some point nothing is left.

::: theorem The greedy method ends (Fibonacci, 1202, and Sylvester, 1880)
The greedy method needs {a:at most as many pieces} as {g:the number on top of the fraction}.
:::

But being greedy is not always clever. For 5/121 the method needs five pieces, and the last denominator has 25 digits. Yet three pieces are enough: 1/33 + 1/121 + 1/363. **The best choice for the moment is not always the best in the end.**

::: precise
Let $1/n$ be the largest unit fraction with $1/n ≤ a/b$. Then $a/b − 1/n = (an − b)/(bn)$ and $0 ≤ an − b < a$, because $1/(n − 1) > a/b$.
:::

::: quiz
What does the greedy method take first for 4/5?
- [x] 1/2
- [ ] 1/5
> 1/2 is the largest unit fraction below 4/5.

Why does it always come to an end?
- [x] The number on top gets smaller each time
- [ ] The denominators get smaller each time
> The denominators grow, often terribly fast. But the top falls down to 0.
:::

::: recap
Always taking the largest unit fraction leads to the goal. But often there is a much shorter way.
:::
