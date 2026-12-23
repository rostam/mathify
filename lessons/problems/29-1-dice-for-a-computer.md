---
title: Dice for a computer
part: 29
blurb: How chance helps.
---
Is 1,000,003 a prime? You could try all possible divisors. For numbers with 300 digits this is hopeless. But there is a trick: **ask a random witness.**

Choose {g:a random number} below the one in question and carry out a short calculation with it. If the number is not a prime, then most witnesses {a:expose} it. If ten witnesses find nothing, you can be nearly sure.

::: demo px-witness
Choose a number. How many of the possible witnesses expose it?
:::

::: theorem Honest witnesses (Rabin, 1980)
If {g:an odd number is not a prime}, then {a:at least three quarters} of the possible witnesses expose it.
:::

With ten random witnesses the risk of a mistake is less than one in a million. With 50 it is smaller than the chance that the computer breaks down during the calculation. Every time you open a secure web page, primes found in this way are at work.

This leads to the question of the course: does the computer **need** this luck? Or can one always do without?

::: precise
For $n − 1 = 2^s d$ with odd $d$, the number $a$ is a witness if $a^d$ is not 1 and none of $a^d, a^{2d}, …, a^{2^{s−1}d}$ is −1 modulo $n$. Gary Miller had found the test in 1976.
:::

::: quiz
What does a witness do?
- [x] It shows that a number is not a prime
- [ ] It names a divisor
> It exposes the number without saying which divisors it has.

How safe are ten random witnesses?
- [x] The risk is below one in a million
- [ ] They are right half the time
> A quarter times itself ten times is less than a millionth.
:::

::: recap
Chance can make calculations very fast, with a tiny risk of error. We ask whether one can always do without it.
:::
