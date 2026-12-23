---
title: Nine quarters
part: 3
blurb: What was announced in 2026: the end of the race.
---
In October 2026 OpenAI published a method with exponent 9/4, that is 2.25. A jump like that had not been seen for decades. In November a second paper followed with an even bigger claim: **it cannot be done any better**.

::: theorem The exponent is 9/4 (announced in 2026)
The exponent of {g:matrix multiplication} is exactly {a:$ω = 9/4$}.
:::

So the perfect ending did not come true. Many experts had expected 2. The answer is an odd number in between, and there is a picture that explains where it comes from.

## Prices as distances

Imagine three people in three places. To send one bit of information from one to another costs as much as **the distance** between them. A bit that all three need costs as much as a shared line to all of them.

Matrix multiplication needs three ordinary wires, one between each pair. A clever method replaces them by one shared label. So compare the two prices: *all three wires*, divided by *one shared line*. This ratio is a lower limit for the exponent.

::: demo px-prices
Move the places in the flat world. Then look at the fork.
:::

In a {g:flat} world the ratio is always 2, whatever triangle you take. That only gives what we knew before. But distances can also be measured in **curved** worlds, where roads run like the branches of a tree. For three tips of a fork the three wires cost 6 and the shared line costs 8/3, according to the paper. The ratio is {a:$9/4$}.

## Has it been checked?

Both halves have been checked by computer in Lean. For the method with exponent 9/4 there are also new accounts by researchers outside OpenAI, among them Amanov, van den Berg and Zuiddam. For the claim that it cannot be done better we found no such account up to 23 December 2026.

## What is still open

- Is there a method that is faster **in practice**? The new one only pays off for tables of absurd size.
- What is the smallest number of multiplications for 3 × 3 tables? It is between 19 and 23.

::: quiz
What is the exponent, according to the new papers?
- [x] 9/4
- [ ] 2
> Most had hoped for 2.

What does the flat world say about the exponent?
- [x] It is at least 2
- [ ] It is at least 9/4
> Only the curved world gives the sharper limit.
:::

::: recap
According to two papers from 2026 the exponent is exactly 9/4. The lower limit comes from measuring the price of information as distance in a curved world.
:::
