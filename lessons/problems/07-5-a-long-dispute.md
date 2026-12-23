---
title: A long dispute and a new proof
part: 7
blurb: From 2012 to 2026.
---
In 2012 Shinichi Mochizuki published a proof of abc on his website, more than 500 pages long, in a language that he had invented himself. Hardly anyone understood it. In 2018 Peter Scholze and Jakob Stix visited him and then explained that one step has a gap that cannot be closed. Mochizuki disagrees. A journal published the work in 2021, but most experts do not accept it.

Then came December 2026. On the 7th Levent Alpöge of Anthropic announced a proof made with Claude. On the 12th OpenAI published its own.

::: theorem The abc conjecture (proofs announced in 2026)
For every limit above 1 only {g:finitely many} hits have a higher {a:quality}. There is even an explicit bound for how large they can be.
:::

## Finite, but how large?

The new paper gives a number beyond which no extreme hit exists. But what a number! It is a **tower of twos**: 2 to the power of 2 to the power of 2, and so on, six storeys high, with an enormous number on top.

::: demo px-tower
Add storeys to the tower. Watch how fast the number of digits grows.
:::

So you cannot simply check the rest by computer. All the same, "finite with a known limit" is much more than "finite".

## The idea

Suppose there were an extreme hit. From its many repeated primes the proof builds two large tables of whole numbers. In one of them everything is divisible by a very large number. The other has small entries. A comparison of the two shows that they cannot fit together. Repeated primes are thus made to pay a price, much as the derivative does for polynomials.

## Has it been checked?

The Lean proofs of both groups have been checked by Andrew Sutherland at MIT, and they passed. He stresses that somebody still has to confirm that the statements in Lean say exactly what the papers claim. By 23 December 2026 no expert review had been published. Alpöge's Lean code was first released in a scrambled form that people could not read, which was heavily criticised.

## What is still open

- Is $c < rad(abc)^2$ always true? No exception is known.
- Is Reyssat's hit from lesson 2 the most extreme of all?

::: quiz
What was the problem with the proof from 2012?
- [x] Experts found a step that they could not accept
- [ ] It was too short
> The dispute has never been settled.

What does the new bound look like?
- [x] A tower of powers, far beyond any computer
- [ ] A number with a hundred digits
> Finite does not mean small.
:::

::: recap
After a long dispute about an earlier proof, two new proofs were announced in December 2026. Computers have checked them, and expert review is still to come.
:::
