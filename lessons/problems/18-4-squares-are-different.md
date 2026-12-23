---
title: Squares are different
part: 18
blurb: The ten exceptions.
---
Why does Beal ask for powers of at least 3? Because with squares there really are solutions **without a common factor**. Ten are known.

::: demo px-ten
Go through the ten known exceptions. Look for the square in each one.
:::

The smallest is {a:$1 + 2^3 = 3^2$}. The largest contain numbers with 15 digits. In each of them {g:a square} occurs.

Is there a reason why exceptions are so rare? Here is a rough count. Up to one million there are 1,000 squares, but only 100 cubes and only 31 fourth powers. The higher the powers, the **thinner** they are sown. That two of them add up to a third by luck becomes extremely unlikely.

::: theorem Darmon and Granville (1995)
Fix three powers with {a:$1/i + 1/j + 1/k < 1$}. Then there are only {a:finitely many} {g:solutions} without a common factor.
:::

That holds for each choice of powers separately. But there are infinitely many choices. Together, there could still be infinitely many exceptions. This is where the [abc conjecture](@7.4) would help.

::: precise
The Fermat–Catalan conjecture says that only finitely many coprime solutions exist for all such exponents together. The ten known ones include $1^i + 2^3 = 3^2$ and $15613^3 = 33^8 + 1549034^2$.
:::

::: quiz
What do all ten known exceptions have in common?
- [x] A square occurs in them
- [ ] They contain the number 1
> That is why Beal's conjecture speaks only of powers from 3 on.

Why are solutions with high powers rare?
- [x] High powers lie far apart
- [ ] High powers are always even
> Up to one million there are only 31 fourth powers.
:::

::: recap
With squares there are exceptions without a common factor. Ten are known. For any fixed powers there are only finitely many.
:::
