---
title: The music of the primes
part: 6
blurb: Every zero is a tone.
---
What do zeros have to do with primes? Riemann's answer is one of the most beautiful in mathematics. **Every zero is a wave. Add all the waves, and you get the staircase of the primes.**

::: demo px-waves
Add zeros. The smooth curve learns to climb the steps.
:::

It is like music. A sound is made of many tones. The height of a zero tells you the *pitch* of its tone. Its distance from the edge tells you the *loudness*.

If all zeros lie on the middle line, all tones are equally and moderately loud. No tone drowns out the others. Then the primes stray from the smooth curve as little as possible. A zero beside the line would be a tone that roars.

::: theorem What the hypothesis gives (von Koch, 1901)
If all {g:zeros} lie on the line, the error in counting {g:primes} up to $x$ is only about {a:$√x$}, times a small factor. And the other way round.
:::

A count up to a trillion would then be wrong by little more than a million at most. This is the same size as the error you get when tossing coins. In this sense the primes behave as if they were **as random as possible**.

::: precise
$ψ(x) = x - Σ x^ρ/ρ - log 2π - ½ log(1 - x^{-2})$, summed over the nontrivial zeros $ρ$. Under the hypothesis, $|π(x) - Li(x)| < √x log x / 8π$ for $x ≥ 2657$ (Schoenfeld, 1976).
:::

::: quiz
What does each zero contribute?
- [x] A wave
- [ ] A prime
> Only all the waves together form the steps at the primes.

What would a zero beside the line do?
- [x] It would make a tone louder than all others
- [ ] Nothing
> Then the primes would stray much further from the smooth curve.
:::

::: recap
Each zero is a wave, and all the waves together form the staircase of the primes. Zeros on the line mean the smallest possible error.
:::
