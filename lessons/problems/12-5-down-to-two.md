---
title: Down to two
part: 12
blurb: What was announced in 2026.
---
That the exponent of π is finite at all was first shown by Kurt Mahler in 1953. His bound was 42. After that, generations of mathematicians pushed the number down.

::: demo px-limits
Move through the years. How close did the bound come to 2?
:::

In 2020 it stood at 7.103, a long way from 2. For the Flint Hills one would have needed 2.5. Then came a paper of ten thousand words, dated 24 September 2026.

::: theorem The exponent of π (announced in 2026)
The irrationality exponent of {a:$π$} is exactly {a:2}. So {g:fractions} come no closer to π than to an ordinary number.
:::

## A number between 0 and 1

The heart of many such proofs is almost a joke: **there is no whole number between 0 and 1.**

Suppose there were far too many excellent fractions for π. Choose a few of them, each much larger than the one before. From them you build a large table of numbers, and from the table a single number, its {g:determinant}. You meet it again in [the course on plus and minus](@15.1).

- Because it is made of fractions with known bottom numbers and is not 0, it **cannot be too small**.
- Because the fractions are so close to π, it **must be very small**.

Both cannot be true. So there are not that many excellent fractions. The hardest part is to show that the number is not 0.

## Has it been checked?

The theorem has been checked by computer in Lean. That the Flint Hills sum has a limit follows from it, but this step is not part of the check. The mathematician François Charles has read the paper. To Charles the text felt somewhat opaque, but the idea turned out to fit elegantly into theory that already existed. That is a reader's comment and not a full review.

## What is still open

- The proof does not say **from where on** the promise holds.
- Do the numbers in the continued fraction of π stay below some limit? Nobody knows.
- Is every digit equally frequent in π? That is open too.

::: quiz
What was the best bound before 2026?
- [x] About 7.1
- [ ] 2.5
> For the Flint Hills one would have needed less than 2.5.

Why does the proof lead to a contradiction?
- [x] One number would have to be very small and yet not too small
- [ ] π would have to be a fraction
> This trick is behind many proofs about such numbers.
:::

::: recap
According to a paper from 2026 the exponent of π is 2. It follows that the Flint Hills sum has a limit.
:::
