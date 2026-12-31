---
title: The function that knows the primes
part: 6
blurb: What a million-dollar question is about.
---
Take the endless sum

$$ζ(s) = 1 + 1/2^s + 1/3^s + 1/4^s + …$$

For $s = 2$ it is $π^2/6$, as in lesson 22. Euler noticed that the same number is also a *product*, with one factor for each {g:prime number}. So this function knows the primes.

Riemann had the decisive idea in 1859: put in *complex* numbers for $s$. The sum itself makes sense only to the right of 1. But the function can be continued to the whole plane, with a single pole at 1.

::: demo ca-zeta
Move upwards. The light strip is where the interesting zeros lie.
:::

::: theorem The Zeros Steer the Primes (Riemann)
The {g:prime numbers} up to any limit can be counted exactly by a {a:formula in which each zero of $ζ$ contributes one wave}.
:::

To the left there are zeros at −2, −4, −6 and so on, which are easily explained. All others lie in the {g:strip} between 0 and 1. That none lies on the right edge of the strip was shown in 1896 by Jacques Hadamard and Charles-Jean de la Vallée Poussin. From this alone it follows how dense the primes are: near a large number $x$ about one in $log x$ is prime.

## The hypothesis

Riemann suspected that all zeros in the strip lie on the {g:middle line}. For more than 160 years that was the most famous open question of mathematics. In November 2026 a proof was announced that had been found with the help of an AI model, and a second one followed in December. Computers have checked both step by step. As of 31 December 2026 we have found no published review of the ideas by experts, and the prize had not been awarded. The [short course on the Riemann hypothesis](riemann-hypothesis.html) tells more.

By the way, $ζ(-1)$ is {a:−1/12}. This is where the famous claim comes from that 1 + 2 + 3 + 4 + … equals −1/12. As a sum it is nonsense. As a continued function it is right, and in physics one can measure its cousin in the tiny force between two metal plates.

::: precise
$ζ(s) = ∏ (1 - p^{-s})^{-1}$ for $Re s > 1$. The completed function $π^{-s/2}Γ(s/2)ζ(s)$ is unchanged by $s ↦ 1 - s$. $ζ(1 + it) ≠ 0$ is equivalent to the prime number theorem.
:::

::: quiz
Where does the sum itself make sense?
- [x] To the right of 1
- [ ] Everywhere
> For the rest of the plane one needs continuation.

What does the Riemann hypothesis say?
- [ ] There are infinitely many primes
- [x] All zeros in the strip lie on its middle line
> That there are infinitely many primes was already known to Euclid.
:::

::: recap
The zeta function can be continued to the whole plane. Its zeros tell how the primes are distributed.
:::
