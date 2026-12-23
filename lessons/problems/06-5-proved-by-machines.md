---
title: Proved, and not yet understood
part: 6
blurb: What happened at the end of 2026.
---
For 167 years this was the most famous open question. Then everything happened within three months.

- **October 2026.** OpenAI published a proof that no zero lies beyond 7/8. No such strip had been known before.
- **20 November.** The mathematician Levent Alpöge, who works at Anthropic, published a full proof that he had made with the AI model Claude. It was written only in Lean, the language in which computers check proofs.
- **12 December.** OpenAI published a second, quite different proof, on paper and in Lean. It holds for a larger family of zeta functions as well.

::: theorem The Riemann hypothesis (proofs from 2026)
All {g:zeros} of the zeta function in the strip lie on the {a:middle line}.
:::

## The idea of the second proof

How can you count primes without letting too many through? Use a trick by Sergei Stepanov. Suppose you want to show that there are **few** special points. Build one object that has a zero at each of them, and not just once but many times over. If the object is not too large, there cannot be many such points.

For primes there is an old fact that helps: the clock rule of Fermat.

::: demo px-clocks
Choose a clock. Take each number to the power of the clock. Which clocks give everything back?
:::

On a clock with a prime number of hours, $a^p$ always gives back $a$. So $a^p - a$ is "zero" for the prime $p$. The proof builds a giant grid of numbers that is divisible by each prime many times and yet not too large. If a zero lay beside the line, there would be a place with too many primes, and that grid could not exist.

## Has it been checked?

The two Lean proofs have been checked several times by people outside the companies. The groups that look after Lean and its library say of the November proof that they have full confidence in it. For the December proof, Andrew Sutherland and Michael Rubinstein report that all checks passed.

**But being checked is not being understood.** By 23 December 2026 no journal had published either proof, and the million dollars had not been awarded. Number theorists are now trying to find out *why* it is true.

## What is still open

- What do these proofs really mean? Can they be made short and clear?
- The same question for the many relatives of the zeta function is only partly answered.
- Are the gaps between zeros really like those of random matrices?

::: quiz
What did the first full proof look like?
- [x] It was written in a language for computers
- [ ] It was an article in a journal
> A readable version was missing. That is unusual and led to much debate.

What remains to be done?
- [x] To understand the proofs
- [ ] To check a few more zeros
> A proof should not only convince but also explain.
:::

::: recap
At the end of 2026 two different proofs of the Riemann hypothesis were published. Computers have checked them, and people are only beginning to understand them.
:::
