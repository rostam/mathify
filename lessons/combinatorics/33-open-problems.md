---
title: What nobody knows yet
part: 6
blurb: Open questions, what fell recently, and where to read more.
---
You can multiply shapes in *two* ways. The first you know from lesson 19: there the boxes are put together. In the second the number of boxes stays the same. Let one shuffle act on two worlds at once. The result splits into building blocks. How often does each shape appear?

::: demo ac-kron
Two shapes with six boxes each. Which shapes are in their product?
:::

These numbers are called {a:Kronecker coefficients}. They can be calculated, for example with the table from lesson 22. But the calculation has plus and minus signs, and nobody knows what the numbers *count*. Francis Murnaghan first studied them in 1938. In all this time no rule has been found that says: fill boxes in such and such a way, and count.

::: theorem The question of Kronecker coefficients
The {a:Kronecker coefficients} are never negative, since they tell {g:how often a building block appears}. Wanted: {g:things that they count}.
:::

## Still open

This list gives the state on **29 December 2026**. Look for news before you rely on it.

- **A rule for the Kronecker coefficients.** Some experts suspect that there is none, and this too could perhaps be proved one day.
- **Groups of groups.** Split 6 things into three pairs, or into two groups of three. Each choice gives a world on which shuffles act. In 1950 Herbert Foulkes suspected that the world with *many small* groups always contains everything that the world with *few large* groups contains. This was known if the numbers are very different or if one of them is at most 5. In September 2026 OpenAI announced a proof for 6 as well. The general question is open.
- **A rule for flags.** Lesson 21 counted lines. If you ask about points on lines on planes at once, the answers are again never negative, and there is no general rule. For some cases there is one, and new ones were added in 2026.
- **Trees and colours.** Does Stanley’s function tell all trees apart (lesson 32)?
- **Tables and stacks.** Is there a simple pairing (lesson 30)?
- **Crumpled rooms.** Do the polynomials of Kazhdan and Lusztig (lesson 28) depend only on the pattern of who is above whom? In January 2026 this was proved for one of the coefficients. In September 2026 OpenAI announced a proof of the whole statement. It has been checked by computer in Lean, but we have found no review by outside experts.

## What fell recently

- **The Stanley–Stembridge conjecture** (2024, lesson 32). For its stronger version with a letter $q$ OpenAI announced a proof in September 2026.
- **Saxl’s conjecture.** Look at the staircase 3 + 2 + 1 in the demo: multiplied by itself, it contains *every* shape. Jan Saxl suspected in 2012 that this is so for every staircase. In September 2026 OpenAI announced a proof written by an AI model. In December 2026 an easier version for human readers appeared.
- **A symmetry with two dials.** There is a version of the Catalan numbers with two letters, $q$ and $t$. One may swap them, which was known for a long time from algebra. In December 2026 a paper gave a pairing that shows it. It has not been reviewed yet, as far as we know.

## What you can take with you

- **Look for a pairing.** It shows why two numbers are equal.
- **Let things cancel.** What is left is often the answer.
- **Never negative? Then it counts something.** Look for what.

::: theorem The idea of the whole course
{g:Boxes, paths and networks} obey {a:algebra}. And {a:algebra} often becomes clear only once you see {g:what it counts}.
:::

## Where to read next

In rising order of difficulty:

- *Proofs that Really Count* by Arthur Benjamin and Jennifer Quinn. Pairings and nothing else, with much humour.
- *Integer Partitions* by George Andrews and Kimmo Eriksson. A gentle book about lessons 4 to 6.
- *Algebraic Combinatorics: Walks, Trees, Tableaux, and More* by Richard Stanley. A first textbook, after some linear algebra.
- *The Symmetric Group* by Bruce Sagan. All about parts 2 and 3.
- *Young Tableaux* by William Fulton. From the sliding game to lines in space.
- *Enumerative Combinatorics* by Richard Stanley, in two volumes. The great standard work.
- The [On-Line Encyclopedia of Integer Sequences](https://oeis.org). Type in a few numbers, and it tells you what they count.

::: quiz
What is missing for the Kronecker coefficients?
- [x] A rule that says what they count
- [ ] A way to calculate them
> They can be calculated, but with plus and minus signs.

What is special about the shape 3 + 2 + 1?
- [x] Multiplied by itself in the second way, it contains all shapes
- [ ] It has only one filling
> Saxl suspected that this is so for every staircase.
:::

::: recap
Many numbers in this field are never negative, and nobody knows what they count. To find it out is the great task.
:::
