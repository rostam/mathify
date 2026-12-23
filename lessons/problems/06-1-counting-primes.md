---
title: Counting primes
part: 6
blurb: Disorder up close, order from afar.
---
Some numbers cannot be divided: 2, 3, 5, 7, 11, 13. They are the **primes**, the building blocks of all numbers. Where do they lie? Up close they seem to come at random. Sometimes two are close together, sometimes there is a long gap.

But let us just **count** them. Climb one step at every prime.

::: demo px-stairs
Zoom out. What happens to the staircase?
:::

From afar the staircase is almost a smooth curve. At the age of about fifteen, Carl Friedrich Gauss noticed the rule: near a number $x$, about one number in {a:log x} is prime. Near a thousand it is every seventh, near a million every fourteenth.

::: theorem The Prime Number Theorem (1896)
The number of {g:primes} up to $x$ is about {a:$x / log x$}, and the relative error goes to zero.
:::

Jacques Hadamard and Charles-Jean de la Vallée Poussin proved it, a hundred years after Gauss.

But "about" is not enough. **How large is the error?** Up to a million there are 78,498 primes. Gauss's better formula says 78,628. It misses by 130. Will the error always be so small? That is the question behind the Riemann hypothesis.

::: precise
$π(x) ∼ Li(x)$, where $Li(x)$ is the integral of $1/log t$ from 2 to $x$. Here log is the natural logarithm.
:::

::: quiz
What did Gauss notice?
- [x] The share of primes shrinks in a regular way
- [ ] Primes follow a simple pattern one by one
> Single primes look random. Their number does not.

What does the Riemann hypothesis tell us about?
- [x] How large the error of the count is
- [ ] Which number is the next prime
> It is about the crowd and not about single primes.
:::

::: recap
Primes look random, but their number follows a smooth curve. The big question is how far they stray from it.
:::
