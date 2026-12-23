---
title: Two trees
part: 26
blurb: What was announced in 2026.
---
::: theorem Barnette's conjecture (announced in 2026)
{g:Every solid} on which three edges meet at each corner and {a:all faces are even} has a round trip.
:::

The paper has only 11 pages.

## Look at the faces

The proof does not look for the trip directly but looks at {g:the faces}. A round trip divides them into inside and outside. On both sides the faces hang together like {g:a tree}: with branches, but without a closed ring. And the reverse is true as well: **whoever divides the faces into two trees has found a round trip.**

::: demo px-twotrees
Look at the two trees. Search for further round trips.
:::

To find the two trees, the proof assigns each black corner one of its faces, so that every face occurs once. Such assignments can be changed step by step. The proof pairs them off with {a:plus and minus signs}. Nearly all cancel, but a rest always remains. So there is at least one that gives two trees.

## Has it been checked?

The theorem has been checked by computer in Lean. Zhentao Li has written an explanation that replaces some parts by simpler arguments. We found no formal review by 23 December 2026.

Jake Boggan, who had thought about this question for 24 years, wrote on the day of the announcement that the news made him sad in a distant way, as if an old love had died. That too is part of the story.

## What is still open

- Is there a fast method that finds the round trip? The proof does not directly give one that is quick.
- What about networks that cannot be drawn without crossings? There are exceptions there, and nobody knows exactly where the border runs.
- Does every network that looks the same from every dot have a path through all its dots? László Lovász asked this in 1969.

::: quiz
What do two trees of faces give?
- [x] A round trip along their common border
- [ ] A colouring with two colours
> The border between the two trees passes every corner exactly once.

Why is there always a solution?
- [x] After cancelling with signs something always remains
- [ ] A computer has tried all solids
> There are infinitely many solids, so trying is not enough.
:::

::: recap
According to a short paper from 2026 Barnette's conjecture is true. The key is to divide the faces into two trees.
:::
