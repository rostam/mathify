---
title: The conjecture is proved
part: 5
blurb: What was announced in 2026, and how the proof goes.
---
In the autumn of 2026 OpenAI published a proof of the Unique Games Conjecture, found by one of its AI models.

::: theorem The Unique Games Theorem (announced in 2026)
Khot's conjecture is true: telling {g:almost perfect} unique games from {g:nearly hopeless} ones is {a:as hard as the hardest puzzles}.
:::

## The idea: messages that survive damage

To show that a task is hard, you translate a hard puzzle into it. The translation has to do two things at once. A solvable puzzle should become an *almost perfect* game. An unsolvable one should become a *hopeless* game, however cleverly somebody cheats.

For this the answers are written in a **code**, with a lot of repetition, as on a scratched disc. Tests look at only two places of the code. The problem was that earlier codes were too sensitive: even honest answers failed the test about half of the time. The new proof uses a **code that stays almost unchanged** under the small disturbances of the test, and that still gives away a cheat.

::: demo px-repair
Damage the message and see whether it can still be read.
:::

## Has it been checked?

The theorem has been checked by computer in Lean. **Dana Moshkovitz**, an expert on this question, has written an account of the proof for other researchers and says that the conjecture has been proved. She also said that the original paper is very hard to read.

## What about the crack in the wall?

In [the previous course](@4.5) you saw that the hardest puzzles can be solved a little faster than expected. The two results do not contradict each other. "As hard as the hardest puzzles" stays true, even if those are a little less hard than people thought.

## What is still open

- Is there a shorter proof that shows *why* it is true?
- For some tasks, the exact limit of fast methods is still unknown.

::: quiz
What was wrong with the earlier codes?
- [x] Honest answers failed the test too often
- [ ] They were too short
> The game must be almost perfect for honest answers.

What follows for Max-Cut?
- [x] 0.878 is the best guarantee, unless P equals NP
- [ ] A better method will come soon
> The odd number is the true limit.
:::

::: recap
The conjecture has been proved, with a code that hardly changes under small disturbances. Many simple methods are therefore the best possible.
:::
