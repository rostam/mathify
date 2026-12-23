---
title: What about fractions?
part: 9
blurb: The part that stayed open.
---
Hilbert asked about whole numbers. But we often calculate with **fractions**. Is there perhaps a method that decides whether an equation has a solution in *fractions*?

That sounds like a small change. But it changes everything.

::: demo px-points
Choose an equation. Points with whole numbers are yellow, points with fractions are blue.
:::

$x^2 + 11y^2 = 3$ has no solution in whole numbers, but it has one in fractions: (1/2, 1/2). So some equations suddenly have a solution. Could it be that fractions are so much more flexible that a method exists?

The proof of 1970 cannot simply be carried over. It needs whole numbers in order to describe the steps of a program. You would have to be able to say **"this fraction is a whole number"** by means of equations. For half a century nobody knew whether that is possible.

::: theorem Julia Robinson's Theorem (1949)
The {g:whole numbers} can be singled out among the fractions by a {a:formula} with the words "for all" and "there is".
:::

This was a start. But an *equation* may only say "there is". The words "for all" are not allowed. Bjorn Poonen and Jochen Koenigsmann came closer and closer to the goal in 2009 and 2010, but the last step was missing.

::: precise
The question is whether the existential theory of the field $ℚ$ is decidable. Koenigsmann gave a universal definition of $ℤ$ in $ℚ$. An existential one would settle the problem.
:::

::: quiz
Why does the old proof not work for fractions?
- [x] It needs a way to recognise whole numbers by equations
- [ ] Fractions are too large
> Without that you cannot describe a program step by step.

What is an equation allowed to say?
- [x] "There is a number with ..."
- [ ] "For all numbers ..."
> Having a solution means exactly: there is one.
:::

::: recap
For fractions the question stayed open, because it was unclear whether equations can recognise whole numbers.
:::
