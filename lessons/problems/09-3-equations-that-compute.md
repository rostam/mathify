---
title: Equations that compute
part: 9
blurb: Why Hilbert's machine does not exist.
---
What do programs have to do with equations? At first sight nothing. But look at what equations can **describe**.

::: demo px-lists
Choose an equation. The marked numbers are exactly those n for which it has a solution.
:::

"$n = 2x$ has a solution" is just another way of saying: $n$ is even. "$n = (x + 2)(y + 2)$ has a solution" means: $n$ is not a prime. So an equation can express a property.

How far does this go? Martin Davis, Hilary Putnam and **Julia Robinson** worked on this question for twenty years. In 1970 the 22-year-old Yuri Matiyasevich found the last missing piece, using the Fibonacci numbers.

::: theorem The MRDP Theorem (1970)
Every list that a {a:computer program} can print can also be described by an {g:equation}.
:::

Equations are therefore as powerful as computers. For each program there is an equation that has a solution exactly when the program stops. Whoever could decide all equations could also decide all programs. That is impossible, as Turing showed. So **Hilbert's machine does not exist**.

::: precise
Every recursively enumerable set of integers is Diophantine. Hence Hilbert's tenth problem over the integers is undecidable. The letters stand for Matiyasevich, Robinson, Davis and Putnam.
:::

::: quiz
What does "$n = (x + 2)(y + 2)$ has a solution" say, for x and y from 0?
- [x] n is not a prime and at least 4
- [ ] n is a prime
> Then n is a product of two numbers that are at least 2.

Why does Hilbert's machine not exist?
- [x] It could also decide whether programs stop
- [ ] There are too many equations
> And nobody can do that.
:::

::: recap
Equations can describe everything that computers can print. So no method can decide every equation in whole numbers.
:::
