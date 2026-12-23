---
title: Thick sets always have patterns
part: 2
blurb: What was announced in 2026, and how the proof goes.
---
In the autumn of 2026 OpenAI published a proof, found by one of its AI models, that Erdős was right.

::: theorem Erdős's conjecture (proof announced in 2026)
If the sum of the {a:upside-down numbers} of a set grows without limit, the set contains {g:evenly spaced runs} of every length.
:::

## The idea: zoom in

Suppose a set has *no* evenly spaced runs of some length. Then something must be out of balance. A random set of the same size would have many runs. So this set is not random. It has a hidden rhythm.

If there is a rhythm, you can zoom in. Pick out the numbers that keep the beat, for example every third number. In that smaller world the set is **more crowded** than before. Then you repeat this. But a share cannot rise above 100 per cent. So after some steps the game must end, and a run must appear.

::: demo px-zoom
Find the step and the start at which the set is most crowded.
:::

This idea goes back to Roth. The hard part is the **price of zooming**: every step loses numbers. If you lose too many, nothing is left at the end. The new proof keeps this loss small, for runs of every length. It builds on work by James Leng, Ashwin Sah and Mehtaab Sawhney from 2024.

## Has it been checked?

The conjecture itself has been checked by computer in Lean. The paper also claims an exact limit for how large a set without runs can be, and that part is not covered by the computer check. By 23 December 2026 the paper had not been published in a journal.

## What is still open

- How large can a set without three evenly spaced numbers *really* be? The best examples and the best limits are still far apart.
- How long can the colour game of lesson 1 last? For most lengths there are only rough bounds.

::: quiz
What happens when you zoom in on a hidden rhythm?
- [x] The set becomes more crowded
- [ ] The set disappears
> And since a share cannot pass 100 per cent, the zooming must stop.

What does the new theorem say about primes?
- [x] It contains the Green–Tao Theorem as a special case
- [ ] Nothing
> The primes are a thick set, and thickness is all that is needed.
:::

::: recap
Every thick set contains evenly spaced runs of every length. The proof zooms in on hidden rhythms again and again without losing too much.
:::
