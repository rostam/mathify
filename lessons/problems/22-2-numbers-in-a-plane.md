---
title: Numbers in a plane
part: 22
blurb: Primes with two directions.
---
Carl Friedrich Gauss extended the whole numbers. Besides steps to the right he allowed steps upwards. The number {a:$3 + 2i$} means: 3 to the right and 2 up. The letter $i$ stands for one step up. All these numbers together form {g:a grid in the plane}.

You can add and multiply them. There is just one new rule: {a:$i × i = −1$}. Two steps up, taken as a product, turn you round.

::: demo px-gauss
Tap or drag to a number. Is it prime, or can it be taken apart?
:::

In this world some old primes fall apart: {a:$5 = (2 + i) × (2 − i)$}. Others, such as 3 and 7, stay whole. There is a simple rule: divide by 4. If 1 is left over, the prime falls apart. If 3 is left over, it stays whole.

::: theorem Fermat's Theorem on two squares
{g:A prime} that leaves the remainder 1 when divided by 4 is {a:a sum of two squares}. One with remainder 3 never is.
:::

So 13 = 4 + 9 and 29 = 4 + 25. The square of the distance from zero decides nearly everything: if it is prime, the number itself is prime in the plane. We call them {g:Gaussian primes}.

::: precise
$a + bi$ with both $a$ and $b$ nonzero is a Gaussian prime exactly if $a^2 + b^2$ is a prime. On the axes, $a$ or $ai$ is a Gaussian prime exactly if $|a|$ is a prime with remainder 3 modulo 4.
:::

::: quiz
What does $3 + 2i$ mean?
- [x] 3 steps right and 2 steps up
- [ ] 5 steps right
> The two directions are kept apart.

Is 5 a prime in the plane?
- [x] No, it is $(2 + i)(2 − i)$
- [ ] Yes, as always
> 5 = 4 + 1 is a sum of two squares.
:::

::: recap
Gauss placed numbers on a grid in the plane. There, too, there are primes, and many old ones fall apart.
:::
