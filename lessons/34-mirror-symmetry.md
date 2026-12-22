---
title: Mirror symmetry
part: 7
blurb: Two different shapes, one physics, and a correct number nobody expected.
---
String theory says that space has six extra dimensions, curled up too small to see. The curled-up part should be a flat shape in the sense of the last lesson, a {g:Calabi–Yau} shape. The best-known one is the {g:quintic}: one equation of degree 5, giving a shape of complex dimension 3.

Around 1990 physicists noticed something odd. These shapes seemed to come in *pairs*. The two members look quite different, but strings moving in them behave identically.

::: demo mirror
Compare the Hodge diamonds of the pair.
:::

The two numbers in yellow swap. One counts the ways to change a shape's {g:sizes}. The other counts the ways to change its {a:equation}. In the mirror, sizes become equations and equations become sizes.

## The test

How many curves of each degree lie on the quintic?

- Lines: **2,875**. Known since the 1800s.
- Conics: **609,250**. Found by Sheldon Katz in 1986.
- Degree 3: nobody knew.

In 1991 Philip Candelas and three colleagues used the mirror. Counting curves is hard, but on the mirror side it turns into a question about how the equation varies, which can be solved with calculus. Their answer for degree 3 was 317,206,375, and they gave the numbers for higher degrees as well.

Two mathematicians had just computed the same number with a big computer program and got something different. Many assumed the physicists were wrong. A month later an error was found in the program. The corrected answer was **317,206,375**.

::: theorem The Mirror Theorem (Givental; Lian, Liu and Yau, 1996–97)
The {g:curve counts} of the quintic, in every degree, are exactly those predicted from the {a:changing equation} of its mirror.
:::

## What is still unknown

The formula is proved. The *reason* is not fully understood. Kontsevich proposed in 1994 that two whole systems of geometry, one on each side, are the same. Others suggest that each shape is woven from doughnuts, and the mirror is made by turning every doughnut inside out. Both ideas are proved in many cases and open in general.

::: precise
The theorem equates the generating function of genus 0 Gromov–Witten invariants of the quintic threefold with periods of the mirror family, after a change of variables. The invariants count curves together with contributions from multiple covers.
:::

::: quiz
What swaps when you pass to the mirror?
- [x] Ways to change sizes and ways to change the equation
- [ ] Left and right hands
> The numbers 1 and 101 trade places.

Why was the number 317,206,375 so convincing?
- [ ] It is very large
- [x] Two completely different methods agreed on it
> One used strings and a mirror, the other a direct computation.
:::

::: recap
Some shapes come in mirror pairs. Hard counting on one side becomes calculus on the other.
:::
