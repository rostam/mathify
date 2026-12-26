---
title: Four colours are enough
part: 2
blurb: The first great theorem that no human has checked in full by hand.
---
In 1852 Francis Guthrie coloured a map of the counties of England. Four colours were enough. Is that always so? He asked his brother, who asked his professor, who passed it on. It took 124 years.

::: demo tg-map
Tap the countries to colour them. Can you do it with four colours?
:::

::: theorem The Four Colour Theorem (Appel and Haken, 1976)
Every {g:map} on paper or on a ball can be coloured with {a:four colours}.
:::

Kenneth Appel and Wolfgang Haken followed an old plan.

1. Find a list of {g:patterns} of which at least one occurs in every map. The list is called *unavoidable*.
2. Show for each pattern: if the map without the pattern can be coloured, so can the entire map. The pattern is then called *reducible*.

If all patterns in an unavoidable list are reducible, you are done. For then every map can be made smaller again and again. The list had almost 2,000 patterns, and a computer checked them for more than 1,000 hours.

Many people were unhappy. Is it a proof if no one can read it? In 1997 Neil Robertson, Daniel Sanders, Paul Seymour and Robin Thomas gave a cleaner version with 633 patterns. In 2005 Georges Gonthier had the whole proof checked by a proof program.

## New in 2026

Six mathematicians, among them Carsten Thomassen, Bojan Mohar and Mikkel Thorup, published a new proof. It shows more: in every large map one can shrink *very many places at the same time*. Thus one can now find a colouring of a map in a time that only grows in step with its size. This proof needs a computer as well.

::: precise
Every planar graph is 4-colourable. The 2026 paper (arXiv 2603.24880) shows that every planar triangulation contains linearly many non-touching reducible configurations or non-crossing obstructing cycles; the follow-up (arXiv 2610.39753) gives a linear-time algorithm.
:::

::: quiz
What does "unavoidable list" mean?
- [x] Every map contains at least one pattern from it
- [ ] Every map contains all of them
> One is enough to make the map smaller.

What is new about the proof of 2026?
- [ ] It does without a computer
- [x] It finds very many places to shrink at once, so colouring becomes fast
> A proof without a computer is still being sought.
:::

::: recap
Four colours are enough for each map. All proofs that are accepted so far need a computer.
:::
