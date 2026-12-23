---
title: A banker's question
part: 18
blurb: Different powers.
---
In 1993 Andrew Beal, a banker in Texas who loves numbers, was playing with Fermat's equation. What if the powers need **not be equal**? Then there suddenly are solutions again:

- $3^3 + 6^3 = 3^5$, that is 27 + 216 = 243.
- $7^3 + 7^4 = 14^3$, that is 343 + 2,401 = 2,744.

Beal had his computer search for more and noticed something. In every example the three {g:bases} have {a:a common prime factor}: in the first one it is 3, in the second it is 7.

::: demo px-recipe
Choose two numbers. The recipe turns them into a solution, always with a common factor.
:::

The recipe is simple. Add two cubes, say 1 + 8 = 9. Then multiply everything by $9^3$. On the left you still have two cubes, and on the right there is $9 × 9^3 = 9^4$. So {a:$9^3 + 18^3 = 9^4$}. The price is the common factor 9.

::: theorem Beal's conjecture (1993)
If {a:$x^i + y^j = z^k$} with powers of at least 3, then {g:$x$, $y$ and $z$} have {a:a common prime factor}.
:::

Beal offered a prize for a proof or a counterexample. It has grown to **one million dollars**. If the conjecture is true, Fermat's Last Theorem follows at once: with equal powers one could divide out the common factor, again and again, until none is left.

::: precise
Equivalent: $x^i + y^j = z^k$ has no solution in coprime positive integers with $i, j, k ≥ 3$. The question was also posed by Robert Tijdeman and Don Zagier in 1994.
:::

::: quiz
What did Beal notice?
- [x] In every solution the bases share a prime factor
- [ ] There are no solutions at all
> There are infinitely many solutions, but all have a common factor.

Where does the common factor in the recipe come from?
- [x] Everything is multiplied by the same number
- [ ] It is chosen at random
> This is how sums become powers, and at the same time the factor appears.
:::

::: recap
With different powers there are many solutions. According to Beal's conjecture, the bases then always have a common prime factor.
:::
