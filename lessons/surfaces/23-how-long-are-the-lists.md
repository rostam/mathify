---
title: How long are the lists?
part: 5
blurb: Two for paper, 35 for the projective plane, and for the torus nobody knows.
---
The theorem says "finite". That can also mean "gigantic".

::: demo tg-lists
Compare the lists. Each step on the scale means ten times as many.
:::

- For {g:paper} there are {a:2}.
- For the {g:projective plane} there are {a:35}. Dan Archdeacon proved in 1980 that the list is complete.
- For the {g:torus} at least {a:17,535} are known. Whether that is all, nobody knows.

::: theorem Archdeacon’s Theorem (1980)
A {g:network} can be drawn on the {g:projective plane} without crossings exactly if {g:none of 35 networks} is a {g:minor} of it.
:::

Wendy Myrvold and Jennifer Woodcock spent years collecting the list for the torus with computers. In November 2026 one part was completed: of the culprits for the torus that do not contain $K_5$, there are {a:exactly 74}.

It gets even stranger. The proof of Robertson and Seymour does not say how to *find* the list. We know that a fast test exists for each property that is preserved when shrinking. But for some properties we do not know the test. This is a rare case in mathematics: a recipe exists, provably, and nobody can write it down.

For drawing on surfaces it is better. There Bojan Mohar found a method in 1999 that works without the list.

::: precise
Excluded minors: sphere 2, projective plane 35 (103 as topological obstructions), torus at least 17,535 (Myrvold and Woodcock, 2018). 74 torus obstructions have no $K_5$ minor (Ulrigg, 2026, preprint), 4 have no $K_{3,3}$ minor (Gagarin, Myrvold and Chambers).
:::

::: quiz
How many culprits are there for the torus?
- [ ] 35
- [x] At least 17,535
> The complete list is still unknown.

What is strange about the proof of Robertson and Seymour?
- [x] It shows that a list exists, but not how to find it
- [ ] It only works for paper
> Such proofs are called non-constructive.
:::

::: recap
Paper has 2 culprits, the projective plane 35, the torus more than 17,000. A finite list can be very long.
:::
