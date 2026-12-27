---
title: Every knot is a braid
part: 2
blurb: Strands that only run forward turn knots into words.
---
A {g:braid} consists of strands that run from left to right and swap places on the way. Join the right ends to the left ones, and you get a knot or a link.

::: demo kt-braid
Build a braid from four kinds of crossings. Which knot arises?
:::

A braid can be written down as a word: “1 over 2, 3 over 2, …”. Braids can also be *multiplied*, by placing one behind the other. And, unlike knots, each braid has an opposite: the same crossings backwards and swapped. So braids form a {a:group}, and one can calculate with them.

::: theorem Alexander’s Theorem (1923)
Every {g:knot} and every {g:link} is a {g:closed braid}.
:::

The idea: choose an axis and go along the string. Wherever it runs around the axis the wrong way, throw this piece over to the other side of the axis. At the end everything runs in the same direction.

So can we forget about knots and calculate with words? Almost. Different braids can give the same knot. Andrei Markov stated in 1936 when that happens: there are just two moves. You may bring a crossing from the end to the front, and you may add a strand with a single crossing.

It was with braids that Vaughan Jones found his polynomial. He was working on a question from quantum physics, and noticed that his formulas followed the same rules as braids.

Braids are also discussed as a basis for quantum computers: there, one would swap particles in a plane, and the calculation would lie in the pattern of the braid. Small disturbances would then do no harm, since they do not change the braid.

::: precise
Artin’s braid group $B_n$ has generators $σ_1, …, σ_{n-1}$ with $σ_iσ_{i+1}σ_i = σ_{i+1}σ_iσ_{i+1}$ and $σ_iσ_j = σ_jσ_i$ for $|i - j| ≥ 2$. Markov’s theorem: closures agree if and only if the braids are related by conjugation and stabilization.
:::

::: quiz
What can braids do that knots cannot?
- [x] Each braid has an opposite that undoes it
- [ ] They can be drawn
> Placed one behind the other, both can be smoothed out.

What does Alexander’s theorem say?
- [ ] Each knot belongs to just one braid
- [x] Every knot can be drawn as a closed braid
> There are even many braids for each knot.
:::

::: recap
Every knot is a closed braid, and braids are words that can be multiplied. So knots become accessible to algebra.
:::
