---
title: The Jones polynomial
part: 4
blurb: How a question from physics led to the best knot formula of its time.
---
In May 1984 Vaughan Jones met the knot expert Joan Birman in New York. He was working on a completely different subject, algebras from quantum physics, and had noticed something that looked like braids. Within a few days it was clear that he had found a new knot invariant, the first new formula of this kind in sixty years. In 1990 he received the Fields Medal.

::: demo kt-jones
Go through the knots and their mirror images. Look at where the bars are.
:::

The {a:Jones polynomial} is Kauffman’s bracket from the last lesson, corrected by the signs of the crossings. It is calculated by pure counting, and yet it sees more than Alexander’s formula.

::: theorem Jones’s Theorem (1984)
The {a:Jones polynomial} depends only on the {g:knot}. For the {g:mirror image} the {a:exponents change their signs}.
:::

For the trefoil you get $t + t^3 - t^4$, for its mirror image the same with negative exponents. They are different, so the two trefoils are different. What cost Dehn deep work is now a single line!

But the question remains: what does it *mean*? With Alexander’s formula, one sees the surface and the space behind it. With Jones’s, one only saw a calculation. Edward Witten gave an answer in 1989: the polynomial is an average in a quantum world with three dimensions, where the knot is the path of a particle. He too received the Fields Medal.

## The great open question

Is the plain ring the only knot with the Jones polynomial {a:1}? By computer all knots with up to {a:24} crossings have been checked, and none was found. In June 2026 a proof was put online, but as of December 2026 we have found no independent confirmation. So we count the question as open.

::: precise
$V(K) = (-A^3)^{-w(D)}⟨D⟩$ at $t = A^{-4}$. $V(1) = 1$ for knots and $|V(-1)| = det(K)$. For links with several components there are infinitely many nontrivial examples with the Jones polynomial of the unlink (Eliahou, Kauffman and Thistlethwaite, 2003).
:::

::: quiz
What did the Jones polynomial show at once?
- [x] The two trefoils are different
- [ ] There are infinitely many knots
> Alexander’s polynomial cannot see this difference.

What is the great open question?
- [ ] Whether the polynomial can be calculated
- [x] Whether only the plain ring has the polynomial 1
> A claimed proof from 2026 has not been confirmed as far as we know.
:::

::: recap
The Jones polynomial comes from counting loops and distinguishes mirror images. Whether it recognizes the plain ring is an open question.
:::
