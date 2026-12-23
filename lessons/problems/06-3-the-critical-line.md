---
title: The critical line
part: 6
blurb: Where the zeros are.
---
Riemann extended the zeta function to the whole plane. For each point $s$ you get a value, which is again a point of the plane. And now a simple question: **where is the value zero?**

There are some dull zeros at −2, −4, −6 and so on. All others lie in a strip between 0 and 1. Riemann calculated a few of them, and they all lay exactly in the middle, on the line at **one half**.

::: demo px-strip
Walk up the middle line. The curve shows the value. Watch for it to pass through zero.
:::

The first zeros are at the heights 14.13, 21.02 and 25.01. Riemann wrote that it was "very probable" that all of them lie on this line. After some fleeting attempts he had put aside the search for a proof.

::: theorem The Riemann hypothesis (1859)
All {g:zeros} of the zeta function in the strip lie on the {a:middle line}, at one half.
:::

Computers have checked more than ten trillion zeros. Every one lies on the line. But in number theory that proves nothing. There are patterns that only break at unimaginably large numbers.

::: precise
Every zero of $ζ(s)$ with $0 < Re s < 1$ has $Re s = 1/2$. The zeros lie symmetrically about that line, by the functional equation.
:::

::: quiz
Where do the interesting zeros lie, according to Riemann?
- [x] On the line in the middle of the strip
- [ ] At the edge of the strip
> The strip runs from 0 to 1, the line is at one half.

Is it enough to check ten trillion zeros?
- [x] No, the next one might lie elsewhere
- [ ] Yes, that is overwhelming
> A single exception would be enough to make the statement false.
:::

::: recap
The zeta function has zeros in a strip. The Riemann hypothesis says that all of them lie on its middle line.
:::
