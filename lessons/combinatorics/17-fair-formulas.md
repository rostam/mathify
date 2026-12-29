---
title: Formulas that treat all letters alike
part: 4
blurb: What stays the same when you swap the names?
---
Three numbers are hidden. You are told only their sum, the sum of their products in pairs, and the product of all three. Can you find out the sum of their *squares*, without knowing the numbers themselves?

::: demo ac-roots
Move the three points. Swap two of them: which numbers change?
:::

Yes! $x^2 + y^2 + z^2$ is always the square of the sum, minus twice the sum of the products in pairs. For 1, 2, 4 that is $7^2 - 2 · 14 = 21$.

All these formulas have something in common: if you swap $x$ and $y$, nothing changes. They are {a:symmetric}. The simplest ones are

- $e_1 = x + y + z$,
- $e_2 = xy + yz + zx$,
- $e_3 = xyz$.

::: theorem The Fundamental Theorem on Symmetric Polynomials
Every {a:formula that treats all letters alike} can be written, in {a:exactly one way}, with the {g:building blocks $e_1, e_2, e_3, …$} alone.
:::

Isaac Newton calculated with this as early as the 1660s. The reason was equations. If $x$, $y$, $z$ are the solutions of an equation of degree three, then $e_1$, $e_2$ and $e_3$ are, up to signs, exactly the numbers that stand *in the equation*. So you know everything symmetric about the solutions without solving anything.

But there are also other sets of building blocks. You can take sums of powers: $x + y + z$, $x^2 + y^2 + z^2$ and so on. Or all products of a given length added up. Each set has one member for every {g:partition}! And translating from one set to another needs numbers which again count something. This translating is a large part of the daily work in this field.

Among all the sets there is one that is better than the others. It comes next, and it is made of boxes.

::: precise
The ring $Λ$ of symmetric functions is $ℤ[e_1, e_2, …]$. In degree $n$ it has bases $m_λ$, $e_λ$, $h_λ$, $s_λ$ and, over $ℚ$, $p_λ$, indexed by partitions of $n$. The Frobenius map identifies $Λ$ with the class functions of all $S_n$ together.
:::

::: quiz
Which formula is symmetric?
- [x] $xy + yz + zx$
- [ ] $x + 2y + z$
> In the second one, swapping $x$ and $y$ changes something.

Three numbers have the sum 5 and the products in pairs add up to 6. What is the sum of the squares?
- [x] 13
- [ ] 25
> 25 − 2 · 6 = 13. The numbers might be 0, 2 and 3.
:::

::: recap
Symmetric formulas do not change when letters are swapped. All can be built from a few basic ones, and the sets of building blocks belong to partitions.
:::
