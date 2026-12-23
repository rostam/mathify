---
title: A machine for equations
part: 9
blurb: Hilbert's wish from 1900.
---
In 1900 David Hilbert presented a list of problems for the new century. The tenth reads, in simple words: **find a method that tells, for every equation, whether it has a solution in whole numbers.**

He did not want the solution itself. He only wanted a clear yes or no, by a recipe that always works.

How hard can that be? Let us take a harmless equation: which numbers are the sum of three cubes, $x^3 + y^3 + z^3 = k$? The cubes may also be negative.

::: demo px-cubes
Choose a number. The computer searches with x, y and z up to 200.
:::

For $k = 29$ a solution is found at once: $27 + 1 + 1$. For 30 you find nothing. Is there none? There is: it was found in 1999, and its numbers have ten digits. For 33 and 42 it took until 2019. There the numbers have 16 and 17 digits.

And for 4 and 5 the search is hopeless, for a simple reason: on a clock with 9 hours, cubes only show 0, 1 and 8. With three of them you can never reach 4 or 5.

::: theorem What searching can do
If a {g:solution} exists, a patient search {a:finds it} sooner or later. If there is none, the search {a:never ends}.
:::

That is the core of the problem. When should you give up?

::: precise
Hilbert asked about Diophantine equations: polynomial equations with integer coefficients in any number of unknowns, to be solved in integers.
:::

::: quiz
What did Hilbert ask for?
- [x] A recipe that always answers yes or no
- [ ] The solutions of all equations
> The answer whether there is one would be enough.

You have searched for a long time and found nothing. What do you know?
- [x] Nothing certain
- [ ] There is no solution
> The smallest solution may have 17 digits.
:::

::: recap
Hilbert wanted a method that decides for every equation whether it has a solution. Searching alone is not enough, because it does not know when to stop.
:::
