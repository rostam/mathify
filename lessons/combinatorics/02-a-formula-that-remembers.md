---
title: A formula that remembers
part: 1
blurb: Pack infinitely many answers into one single formula.
---
In how many ways can you pay 10 with coins of 1, 2 and 5? You could write out all the ways. Then somebody asks about 11, and you start again. Is there a way to get *all* the answers at once?

::: demo ac-coins
Choose the coins and an amount. The height of each bar is the number of ways to pay.
:::

Here is the trick. For the coin 2 write down

$$1 + x^2 + x^4 + x^6 + …$$

Each term is a decision: no coin, one coin, two coins and so on. The exponent says how much it is worth. Do the same for each coin and multiply everything. When you multiply, the exponents *add up*, just like the coins in your hand. So the term $x^{10}$ appears once for every way to pay 10.

::: theorem The Generating Function
Multiply one {a:sum of powers of $x$} for each {g:kind of coin}. In the result the {a:number in front of $x^n$} is the number of {g:ways to pay $n$}.
:::

Such a formula is called a {a:generating function}. Nobody wants to know what $x$ is. It is just a peg on which the answers hang. Herbert Wilf called it “a clothesline on which we hang up a sequence of numbers for display”.

But one may calculate with it! The endless sum $1 + x + x^2 + …$ is $1/(1 - x)$. So all the answers for the coins 1, 2 and 5 are contained in the short line

$$1 / ((1 - x)(1 - x^2)(1 - x^5))$$

Leonhard Euler had this idea around 1740. Since then counting has been a part of algebra.

::: precise
In the ring of formal power series, $∑ p_S(n) x^n = ∏ 1/(1 - x^s)$ over $s$ in $S$, where $p_S(n)$ counts partitions of $n$ with parts in $S$. No question of convergence arises.
:::

::: quiz
Why are the terms multiplied?
- [x] Because exponents add up when you multiply, just as coins do
- [ ] Because the result gets larger
> One term is chosen from each bracket, that is, a number of coins of each kind.

What does the number in front of $x^7$ say?
- [x] In how many ways you can pay 7
- [ ] How many coins you need for 7
> Every way to pay 7 contributes exactly one term $x^7$.
:::

::: recap
A generating function carries infinitely many counts as numbers in front of powers of $x$. Multiplying it does the counting for you.
:::
