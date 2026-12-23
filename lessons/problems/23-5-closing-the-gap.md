---
title: Closing the gap
part: 23
blurb: What was announced in 2026.
---
In May 2026 Domagoj Bradač found an example from geometry for **every** number of friends. It showed: for $s$ friends and $t$ strangers one needs about {a:$t^{s−1}$} guests. Only a power of the logarithm remained uncertain, a comparatively tiny factor.

In autumn OpenAI published papers that settle this factor as well, for five and more friends.

::: theorem Few friends, many strangers (announced in 2026)
For {g:$s ≥ 5$ friends} the number of guests grows like {a:$t^{s−1} / (log t)^{s−2}$}, up to factors that are smaller than any power of the logarithm.
:::

::: demo px-squeeze
Go through the steps. How close did the limits for five friends come?
:::

## Describing a group briefly

The example is Bradač's: guests are pairs of {g:a point and a plane through it}, thrown at random. One must show that no large group of strangers appears. Suppose there is one. Then its members obey so many rules that one could describe the group in **fewer words** than is possible for something random. The proof shortens the description step by step until the contradiction appears.

## Has it been checked?

The statement for five friends and the one for six and more have been checked by computer in Lean. The catalogue of Erdős problems, run by Thomas Bloom, lists the papers but says clearly that this is not a judgement. We found no review by 23 December 2026. The work of Bradač, on which all this rests, comes from a person.

## What is still open

- What happens with **four** friends? There the power of the logarithm is not known.
- What is the exact number for five and five?
- How fast does the number grow for equal sizes? Between about $1.41^k$ and $3.8^k$ nearly everything is possible.

::: quiz
What did Bradač find?
- [x] Good examples for every number of friends
- [ ] The number for five and five
> That one is still unknown.

What does a large group of strangers contradict?
- [x] It would have a description that is too short
- [ ] It would have too many friends
> Random things cannot be described briefly.
:::

::: recap
For a fixed number of friends, from five on, it is now known quite exactly how large the party must be. The basis was an example by Domagoj Bradač.
:::
