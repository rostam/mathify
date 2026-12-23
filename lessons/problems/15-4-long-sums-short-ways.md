---
title: Long sums, short ways
part: 15
blurb: VP and VNP.
---
How hard is a formula? Do not count how long it is when written out. Count the **steps**: how many additions and multiplications you need if you may use every intermediate result again.

Here is an example. {g:Take one number from each pair} and multiply them. Do this for all choices and add up. For 20 pairs these are more than a million products. But there is a short way: **add up each pair first, then multiply the sums.**

::: demo px-short
Add more pairs. Compare the sum written out with the short way.
:::

Leslie Valiant sorted formulas into two classes.

- **VP:** there is {a:a short way}. The determinant belongs here.
- **VNP:** the formula is a sum, perhaps gigantic, of products that are {g:easy to name}. The permanent belongs here.

Every formula in VP is also in VNP. In 1979 Valiant asked whether the reverse is true: does **every** such gigantic sum have a short way, if one is only clever enough?

::: theorem Valiant's conjecture (1979)
{a:VP} and {a:VNP} are different. In particular there is no short way for {g:the permanent}.
:::

This is the little sister of the great question [P or NP](@4.3). There one asks about puzzles, here about formulas. Whoever wants to prove that P and NP are different by the usual way must first separate VP and VNP. So this was regarded as the practice slope.

::: precise
VP: families of polynomials of polynomially bounded degree with arithmetic circuits of polynomial size. VNP: sums of such polynomials over all $0$-$1$ values of polynomially many extra variables. The permanent is VNP-complete in characteristic other than 2.
:::

::: quiz
How do we measure how hard a formula is?
- [x] By the number of steps on the best way
- [ ] By its length when written out
> A sum with a million products can have a way of 39 steps.

What is typical of VNP?
- [x] A huge sum whose single products are easy to name
- [ ] Formulas without plus signs
> The question is whether the sum has a short way.
:::

::: recap
VP contains the formulas with a short way, VNP the huge sums of simple products. Valiant guessed that the two are different.
:::
