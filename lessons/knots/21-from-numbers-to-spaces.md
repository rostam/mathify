---
title: From numbers to spaces
part: 4
blurb: Khovanov’s idea: behind each number stand building blocks.
---
If you count “5 − 3 = 2”, you lose information. Someone who has 5 pink and 3 blue building blocks knows more than someone who only knows the difference. In 1999 Mikhail Khovanov asked: are the numbers in the Jones polynomial perhaps such *differences*? And if so, of what?

::: demo kt-khovanov
Each cell counts building blocks. The columns count alternately plus and minus.
:::

He found the answer in the game from lesson 17. All ways of cutting form the corners of a cube. If you switch *one* crossing from A to B, two loops melt into one, or one splits into two. Khovanov turned these steps into maps between spaces. What remains in the end are the building blocks in the table: {a:Khovanov homology}.

::: theorem Khovanov Homology (1999)
The {a:table} depends only on the {g:knot}. Add up each row with alternating signs, and you get the {a:Jones polynomial}, multiplied by the factor $t^{1/2} + t^{-1/2}$ (written with another letter).
:::

The table knows more than the formula. There are knots with the same Jones polynomial but different tables. And for the table the great question *is answered*:

::: theorem The Kronheimer–Mrowka Theorem (2011)
If the table of a {g:knot} has only {a:2} building blocks, it is the {g:plain ring}.
:::

That is remarkable. The table is pure counting, yet the proof needs equations from physics on four-dimensional spaces.

The table also reaches into four dimensions: a surface between two knots gives a map between their tables. Jacob Rasmussen thus derived a number that tells how knots can end in four-dimensional space. The [course on the smooth world in four dimensions](problem-10-4-knots-and-detectives.html) shows where that has led.

::: precise
$Kh^{i,j}(K)$ is bigraded with $Σ(-1)^i q^j dim Kh^{i,j} = (q + q^{-1})V(K)$ at $q^2 = t$ (up to conventions). The figure shows ranks over ℚ. Rank 2 detects the unknot; the proof uses a spectral sequence to instanton Floer homology.
:::

::: quiz
What does the table contain that the polynomial does not?
- [x] The building blocks themselves, not only their difference
- [ ] The length of the string
> With differences, plus and minus can cancel.

Which question is answered for the table and open for the polynomial?
- [ ] Whether it can be calculated
- [x] Whether it recognizes the plain ring
> Kronheimer and Mrowka proved it in 2011.
:::

::: recap
Khovanov homology replaces numbers by building blocks. It contains the Jones polynomial, and it recognizes the plain ring.
:::
