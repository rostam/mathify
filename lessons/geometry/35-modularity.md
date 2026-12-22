---
title: Two lists that match
part: 7
blurb: The modularity theorem, the bridge that led to Fermat’s Last Theorem.
---
Here are two tasks that seem to have nothing to do with each other.

**Task one: count dots.** Take the {g:elliptic curve} $y^2 + y = x^3 - x^2$. For each clock, count its points and note how far the count falls below $p + 1$ (lesson 21).

**Task two: multiply.** Expand this endless product, in which every whole number has its turn:

$$ q(1 - q)^2(1 - q^{11})^2(1 - q^2)^2(1 - q^{22})^2(1 - q^3)^2(1 - q^{33})^2 … $$

The first terms are $q - 2q^2 - q^3 + 2q^4 + q^5 + …$

::: demo modular
Compare the two lists of numbers.
:::

They are the same list. (The 11-hour clock is left out, because there the curve is singular.) Nothing in the first task hints at the second.

## What the product is

The product is a {a:modular form}. Think of a pattern that repeats, like wallpaper, only much more strongly: it lives in a curved world and has infinitely many symmetries, as in Escher's prints of angels and devils filling a disc. So much symmetry leaves very little freedom, and that makes modular forms easy to list.

::: theorem The Modularity Theorem
For {g:every elliptic curve} whose equation uses only fractions, the list of point counts comes from a {a:modular form}.
:::

Yutaka Taniyama and Goro Shimura arrived at this idea in the 1950s. For years it seemed too good to be true. Andrew Wiles proved it for a large family in 1995, with help from Richard Taylor. Breuil, Conrad, Diamond and Taylor finished the rest in 2001.

## How Fermat falls

1. Suppose $a^n + b^n = c^n$ had a solution with $n$ bigger than 2. It is enough to treat prime values of $n$ from 5 up, because Fermat and Euler had dealt with 4 and 3.
2. Gerhard Frey noticed that $y^2 = x(x - a^n)(x + b^n)$ would then be a very strange elliptic curve.
3. Ken Ribet proved in 1986 that it is *too* strange: its modular form would have to be on a list that is known to be empty.
4. Wiles proved that curves of this type do have modular forms.
5. Contradiction. So there never was a solution.

The bridge between the two lists is believed to be one of many. The *Langlands program* predicts a huge network of such matches between geometry, symmetry and arithmetic.

::: precise
For every elliptic curve $E$ over the rational numbers of conductor $N$ there is a weight 2 newform $f$ of level $N$ with $a_p(E) = a_p(f)$ for all primes $p$. The example has $N = 11$.
:::

::: quiz
In the example, the number in front of $q^{13}$ is 4. How many points has the curve on a 13-hour clock?
- [x] 10
- [ ] 14
- [ ] 18
> 13 + 1 − 4 = 10.

What contradiction proves Fermat's Last Theorem?
- [ ] The numbers would be too large to write down
- [x] A solution would give a curve that must have a modular form and cannot have one
> Wiles showed it must. Ribet showed it cannot.
:::

::: recap
Counting points on a curve and expanding a symmetric product give the same numbers. That match proved Fermat's Last Theorem.
:::
