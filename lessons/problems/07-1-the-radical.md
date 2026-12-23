---
title: The radical
part: 7
blurb: Adding and multiplying do not get along.
---
Take the simplest equation there is: $a + b = c$. For example $5 + 27 = 32$. Now break each number into primes: $5$, $3 × 3 × 3$, $2 × 2 × 2 × 2 × 2$. Something is remarkable here. There are many **repeated** primes, and only three different ones.

Multiply each prime that appears **just once**: $2 × 3 × 5 = 30$. This number is called the {a:radical}. It is smaller than $c = 32$. Is that normal?

::: demo px-radical
Choose a and b. Is the radical larger or smaller than c?
:::

Try it. Almost always the radical is much *larger* than $c$. The case 5 + 27 = 32 is a rare exception.

::: theorem The radical
The {a:radical} of a number is the product of its {g:different primes}, each taken once. The radical of 72 is 2 × 3 = 6.
:::

Behind this is a deep question. *Adding* and *multiplying* are two worlds. If you know the primes of $a$ and of $b$, what can you say about the primes of $a + b$? Practically nothing, it seems. The abc conjecture says that there is a hidden rule after all.

One condition: $a$ and $b$ must have **no common prime**. Otherwise you could cheat, for example with $2^{10} + 2^{10} = 2^{11}$.

::: precise
$rad(n)$ is the product of the distinct primes dividing $n$. We take coprime positive integers $a + b = c$ and compare $c$ with $rad(abc)$.
:::

::: quiz
What is the radical of 48 = 2 × 2 × 2 × 2 × 3?
- [x] 6
- [ ] 48
> The different primes are 2 and 3.

What is usual for a + b = c?
- [x] The radical is larger than c
- [ ] The radical is smaller than c
> Exceptions like 5 + 27 = 32 are rare.
:::

::: recap
The radical multiplies each prime only once. For $a + b = c$ it is almost always larger than $c$.
:::
