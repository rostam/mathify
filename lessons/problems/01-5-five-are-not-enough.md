---
title: Five are not enough
part: 1
blurb: What was announced in 2026, and how the proof goes.
---
In the autumn of 2026 OpenAI published a proof that five colours are not enough either. It was found by one of its AI models.

::: theorem Five colours fail (announced in 2026)
Every colouring of {g:the plane} with {a:five colours} has two points of the same colour at distance 1. So the answer is **6 or 7**.
:::

You might expect a gigantic drawing. There is none. The proof takes a different path in three steps.

1. **Tame the dust.** If there is any five-colouring, however wild, then averaging over many shifts and turns gives a new one that can be *measured*: you can say how much of each region has which colour.
2. **Look at the borders.** Where two colours meet, there is a border. Take a connected piece of it. Some points around it are less than 1 away from one end and more than 1 from the other. They cannot have either of the two colours.
3. **Go round a meeting point.** Around some point the colours must follow each other in a ring of 3, 4 or 5. Rings of five and four contradict themselves. With a ring of three, a whole region is left with only three colours, and the seven points of Moser's drawing fit into it.

::: demo px-border
Make the border longer. In the pink region both colours of the border are forbidden.
:::

So the little drawing from 1961 deals the last blow.

## Has it been checked?

The statement and its proof have been written in **Lean**, a language in which a computer checks every step. The paper itself had not been published in a journal by 23 December 2026, and we found no public report by an expert who had checked it all.

## What is still open

- Is the answer **6 or 7**? Nobody knows.
- Which finite drawing needs six colours? The theorem of De Bruijn and Erdős says that one must exist. None has been written down.

::: quiz
What is the new state of knowledge, if the proof holds?
- [x] 6 or 7
- [ ] Exactly 6
> Five are ruled out. The honeycomb works with seven. Six is open.

Which old friend finishes the proof?
- [x] The seven points of the Moser spindle
- [ ] The honeycomb
> A region with only three colours cannot hold the spindle.
:::

::: recap
Five colours are not enough, according to a proof from 2026 that a computer has checked. The answer is 6 or 7, and nobody knows which.
:::
