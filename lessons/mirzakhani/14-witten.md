---
title: An unexpected visitor from physics
part: 3
blurb: How the ladder proved a famous conjecture a second time.
---
Around 1990 physicists had two different models for gravity in a world with only two dimensions. One was built from random tables of numbers, the other from the space of all surfaces. Edward Witten believed that both describe the same thing. If so, then certain numbers from geometry must obey a very strict pattern.

These are the {a:intersection numbers}. Roughly speaking, they count how often certain natural conditions on surfaces are satisfied at the same time. They are fractions, since surfaces with symmetry are counted with a smaller weight.

::: demo witten
Choose the holes and the marked points. These numbers come out of the pattern.
:::

::: theorem Witten’s Conjecture, proved by Kontsevich (1992)
The {a:intersection numbers} on the spaces of {g:all surfaces with marked points} are tied together by {a:one family of equations}. From {a:two starting values} you can calculate them all.
:::

Maxim Kontsevich proved it with graphs and random tables, and received the Fields Medal in 1998, in part for this.

## Mirzakhani's proof

She looked at her volume polynomials and proved something decisive.

::: theorem Volumes know the numbers
The {a:leading coefficients} of the {a:volume polynomials} are, apart from simple factors, exactly the {a:intersection numbers}.
:::

So her ladder for volumes is *also* a ladder for these numbers. And it turned out to be just the pattern that Witten had predicted. A question from physics had been answered by cutting surfaces into trousers. This came out of a doctoral thesis.

::: precise
The coefficient of $L_1^{2d_1}…L_n^{2d_n}$ with $∑d_i = 3g - 3 + n$ is $⟨τ_{d_1}…τ_{d_n}⟩/(2^{3g-3+n}d_1!…d_n!)$. The generating function is annihilated by Virasoro operators, which is equivalent to the KdV equations. Example: $⟨τ_1⟩ = 1/24$.
:::

::: quiz
What did Witten's conjecture say?
- [x] Certain numbers from geometry follow a strict pattern known from physics
- [ ] Every surface has a shortest loop
> Two models of gravity should agree.

What was new in Mirzakhani's proof?
- [x] It reads the numbers off from volumes, found by cutting along loops
- [ ] It used a computer to check all cases
> The conjecture had been proved before, but nobody expected this way.
:::

::: recap
Hidden in the volume formulas are the numbers of Witten's conjecture. Her ladder gave a new and quite unexpected proof.
:::
