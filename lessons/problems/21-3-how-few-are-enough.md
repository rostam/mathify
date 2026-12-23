---
title: How few are enough?
part: 21
blurb: The search for the shortest sum.
---
Let us count more carefully. For each fraction we look for {a:the smallest number of pieces}. For small denominators a computer can find it by trying.

::: demo px-fewest
Choose a denominator. How many pieces does each fraction need?
:::

Most fractions need only two or three pieces. A few are stubborn. Up to a denominator of 10 nothing needs more than three. The first that needs four is 8/11.

::: theorem Two pieces
{g:$a/b$} is a sum of two unit fractions exactly if {a:two different divisors of $b$} add up to a multiple of $a$, after the fraction has been shortened.
:::

Even seemingly small questions are hard here. In 1948 Paul Erdős and Ernst Straus asked whether 4/n is always a sum of **three** unit fractions. It has been checked for all n up to a 1 with 17 zeros. A proof is still missing.

In this course we ask about the worst case. Fix the denominator. Which numerator needs the most pieces, and how many?

::: precise
$N(a, b)$ is the smallest number of terms for $a/b$. The worst case is $N(b)$, the maximum over all $a$ from 1 to $b − 1$. In 1950 Erdős showed that $N(b)$ is at most about $log b / log log b$.
:::

::: quiz
What is the first fraction that needs four pieces?
- [x] 8/11
- [ ] 1/2
> 1/2 is itself a single piece.

What do Erdős and Straus ask?
- [x] Whether 4/n always needs at most three pieces
- [ ] Whether every fraction needs three pieces
> 8/11 already needs four. Their question is only about fractions with 4 on top.
:::

::: recap
Most fractions need few pieces, but some are stubborn. We ask how many the worst fraction with a given denominator needs.
:::
