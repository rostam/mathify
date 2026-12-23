---
title: A number for closeness
part: 12
blurb: The irrationality exponent.
---
Dirichlet promises errors as small as {a:$1/q^2$}. For some numbers there may be infinitely many fractions with an error of $1/q^3$, or $1/q^{10}$. The largest exponent that works again and again is called the **irrationality exponent**. It is 2 at least.

Can it be larger? Yes, for numbers made for that purpose. In 1844 Joseph Liouville wrote down {g:0.110001000…}, with ones at the places 1, 2, 6, 24, 120 and so on. The gaps grow so quickly that cutting the number off gives fantastic fractions.

::: demo px-exponents
Choose a number. Each dot is one of its best fractions. How high do the dots stay in the long run?
:::

For Liouville's number the dots climb for ever. For $√2$ they sink to 2 at once. And for π? There are two lucky fractions at the start. After that the dots seem to settle near 2, but **a picture never shows the end**.

::: theorem Roth's Theorem (1955)
If a number solves an {g:equation with whole numbers}, such as $√2$, and is not a fraction, then its exponent is exactly {a:2}.
:::

Klaus Roth received the Fields Medal for this. But π does not solve any such equation, so the theorem says nothing about it. For almost all numbers the exponent is 2. Yet for a **particular** famous number that is often very hard to prove.

::: precise
$μ(x)$ is the supremum of all $ν$ for which $0 < |x − p/q| < q^{−ν}$ has infinitely many solutions $p/q$. Always $μ(x) ≥ 2$ for irrational $x$, with equality for almost every $x$. For Liouville's number $μ = ∞$, and $μ(e) = 2$.
:::

::: quiz
What does a large exponent mean?
- [x] Fractions come unusually close, again and again
- [ ] The number is large
> For Liouville's number they come closer than any power allows.

Why does Roth's Theorem not help with π?
- [x] π does not solve an equation with whole numbers
- [ ] π is too long
> That is the theorem of Lindemann from lesson 1.
:::

::: recap
The irrationality exponent measures how well fractions can approach a number. It is at least 2. For most numbers it is exactly 2.
:::
