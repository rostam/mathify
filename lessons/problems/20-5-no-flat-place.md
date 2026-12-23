---
title: No flat place
part: 20
blurb: What was announced in 2026.
---
On 6 October 2026 OpenAI published a paper of 21 pages. It answers Rauch's question for all flat plates with a smooth edge and without holes.

::: theorem Hot spots (announced in 2026)
In {g:a flat plate without holes} and with a smooth edge, the hottest and the coldest place of the last pattern lie {a:only on the edge}.
:::

It even shows more. Imagine the temperature as a landscape with mountains and valleys. Then there is **no flat place** inside at all: no summit, no hollow and no pass. Wherever you stand, it goes uphill in some direction, and the way up leads to the edge.

::: demo px-uphill
Choose a shape. The arrows point uphill. Do you find a place without a direction?
:::

## Too many slow patterns

Suppose there were a flat place inside. The proof takes the arrows and stretches them along the edge in clever ways. Normally that costs {a:energy}. But at a flat place all these costs would be exactly zero. So every stretched picture would be a slowest pattern too, and there would be **far too many** of them. A flat plate has at most two that are really different. Contradiction!

## Has it been checked?

The theorem has been checked by computer in Lean. Rodrigo Bañuelos, who has worked on this question for decades, has written out the proof in detail and simplified a step. In a further paper it is extended to plates with rougher edges. Bañuelos says openly that his text is not an independent proof. This is more expert attention than most results of the collection have had.

## What is still open

- Does the conjecture hold in space for bodies without dents, in three dimensions?
- Is there a proof with the random walkers?

::: quiz
What is excluded inside the plate?
- [x] Every flat place: summit, hollow and pass
- [ ] Every warm place
> It may be warm inside, but somewhere at the edge it is warmer.

Why does the proof lead to a contradiction?
- [x] There would be too many slowest patterns
- [ ] The plate would become too hot
> In a flat plate without holes there are at most two different ones.
:::

::: recap
According to a paper from 2026 the hottest and the coldest place always lie on the edge, if the plate is flat and has no holes. An expert has written the proof out.
:::
