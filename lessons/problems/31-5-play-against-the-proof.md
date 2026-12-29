---
title: Play against the proof
part: 31
blurb: What was announced in 2026. And you may try to refute it.
---
In September 2026 OpenAI dated a paper that gives the answer: {g:Snaky wins}. It was published in October. This is one of the few proofs in this collection against which you can *play*. The computer follows the 728 cards from the paper. If you manage to block for 21 moves, the proof is wrong.

::: demo px-snaky
You are the blocker. Tap a cell after each move of the computer.
:::

::: theorem Snaky is a winner (announced in 2026)
On {g:a large empty board} the builder can always complete {g:Snaky}, in {a:at most 21 moves}, whatever the opponent does.
:::

So Harary's list is complete. There are exactly {a:twelve} winners among all animals, and Snaky is the largest of them.

## Has it been checked?

Yes, and in several ways. The statement has been checked by computer in Lean. Others have worked through the list of cards with programs of their own. When this lesson was made, we did so too: the cards fit together, and in 8,000 test games the strategy won every time within 21 moves. We found no article in a journal.

## What came after

Within weeks others made the plan better, partly with AI models:

- Nándor Sieben, who had worked on the snake for more than twenty years, found a shorter plan. A plan with {a:18} moves on a board of 17 by 17 has been checked in Lean.
- Trevor Morris published a plan for a board of {a:15 by 15}. That is the size Harary had guessed.
- According to Morris the blocker wins on 9 by 9.

## What is still open

- What is the smallest board on which the snake wins? Something from {a:10} to {a:15}.
- How many moves are really needed? Harary guessed about 13.
- What if both players want to build the snake? This game is still a riddle.
- Is there a proof that a human can understand without a list?

::: quiz
What does the paper claim?
- [x] The builder can always complete the snake
- [ ] Nobody can ever build the snake
> At most 21 moves are needed on a large enough board.

How could you refute the proof by playing?
- [x] By blocking for 21 moves
- [ ] By building the snake yourself
> It will hardly work. A computer has checked all the cards.
:::

::: recap
According to a paper from 2026 Snaky wins in at most 21 moves. The proof is a list of cards, and it has been checked by computer several times.
:::
