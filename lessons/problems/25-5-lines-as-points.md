---
title: Lines as points
part: 25
blurb: What was announced in 2026.
---
From 63 down to {a:9} in one leap: this is what a paper by OpenAI claims.

::: theorem Borsuk's rule fails in dimension 9 (announced in 2026)
There is {g:a set in dimension 9} that cannot be cut into {a:10} pieces of smaller diameter.
:::

## The set of all lines

The example is surprisingly natural. Take **all lines through the centre** of a space with four dimensions. Turn each line into a point: write down its direction and multiply all entries with one another. This gives a table of 10 numbers, and because one of them follows from the rest, {a:9 dimensions} remain.

Two of these points are farthest apart if {g:the lines are perpendicular} to each other.

::: demo px-twolines
Turn the two lines in the plane. When are their points farthest apart?
:::

So a piece of smaller diameter must not contain two perpendicular lines. The question becomes: into how many groups must one divide all lines so that **no group contains two perpendicular ones**? The proof shows that 10 groups are not enough. It uses topology, relatives of the Borsuk–Ulam Theorem. A tool that Borsuk himself created helps to bring down his conjecture.

## Has it been checked?

The theorem has been checked by computer in Lean. The encyclopedias MathWorld and Wikipedia mention it. Note the difference: the new example has **infinitely many** points. For examples with finitely many points the record is still dimension 63. We found no review of the paper by 23 December 2026.

## What is still open

- How is it in dimensions 4 to 8? Nobody knows. In dimension 4 it is only known that 7 pieces are enough, according to a paper from 2026.
- Is there an example with finitely many points in dimension 9?

::: quiz
What are the points of the new example?
- [x] Lines through the centre of a four-dimensional space
- [ ] Lists of zeros and ones
> Those were used by Kahn and Kalai.

When are two of these points farthest apart?
- [x] When the lines are perpendicular
- [ ] When the lines are the same
> The same line gives the same point, at distance 0.
:::

::: recap
According to a paper from 2026 Borsuk's rule already fails in dimension 9. The example consists of all lines of a four-dimensional space.
:::
