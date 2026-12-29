---
title: Adding two tables
part: 4
blurb: A question from physics that was answered by a puzzle.
---
A symmetric table of numbers, a *matrix*, stretches a space in certain directions. How strongly it does so is given by its {a:eigenvalues}. A table with three rows has three of them.

Now add two tables. You know the three eigenvalues of each, but not in which directions they pull. What can you say about the eigenvalues of the sum?

::: demo ac-horn
Each pink dot is one sum, with the second table turned at random. Add many of them.
:::

The dots do not go just anywhere. They fill a region with {g:straight edges}! If you know that the largest eigenvalues of the two are 2 and 1.5, then the largest of the sum cannot exceed 3.5. This rule is simple. But there are many others, and Hermann Weyl asked in 1912 what the full list is.

In 1962 Alfred Horn guessed a list, with a strange structure: the rules for tables of size $n$ come from the solutions for *all smaller* sizes. For 36 years nobody could prove it.

::: theorem Horn’s Conjecture (Klyachko, Knutson and Tao, 1998 and 1999)
Three {g:lists of whole numbers} can be the {g:eigenvalues of two tables and of their sum} exactly if the {a:Littlewood–Richardson number} of the three lists is {a:not zero}.
:::

So the question about tables is a question about boxes! Alexander Klyachko built most of the bridge. One piece was missing. If you make all three shapes ten times as large and the number is not zero, was it already not zero *before*? Allen Knutson and Terence Tao proved this in 1999. They translated the rule for filling boxes into pictures that look like {g:honeycombs}. The edges can be pushed about, and if there is any honeycomb at all, then there is one whose lines all lie at whole numbers.

This helps in quantum physics too: if you know the state of a whole, what states can its parts have?

::: precise
Hermitian $A + B = C$ with integral spectra $μ, ν, λ$ exist iff $c^λ_{μν} ≠ 0$. The saturation theorem states that $c^{Nλ}_{Nμ,Nν} ≠ 0$ for some $N ≥ 1$ implies $c^λ_{μν} ≠ 0$. The possible spectra form a convex polytope.
:::

::: quiz
What is unknown when the two tables are added?
- [x] In which directions they pull relative to each other
- [ ] Their eigenvalues
> If both pull in the same directions, the eigenvalues are simply added.

What did Knutson and Tao use for the missing piece?
- [x] Pictures that look like honeycombs
- [ ] A very fast computer
> The honeycombs count the same thing as the Littlewood–Richardson rule.
:::

::: recap
Which eigenvalues a sum of two tables can have is decided by the Littlewood–Richardson rule. Honeycombs gave the last piece of the proof.
:::
