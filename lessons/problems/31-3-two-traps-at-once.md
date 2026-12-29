---
title: Two traps at once
part: 31
blurb: What the snake looks like, and why it is hard to stop.
---
The animal that was left over has six cells: four in a row, and two more that are shifted to the side. Harary called it {g:Snaky}.

The blocker gets one cell per move. So the builder needs {a:two traps at the same time}. Here the computer has four in a row and has just added a fifth. Can you still stop the snake?

::: demo px-threat
Tap a cell to block it. The yellow cells are those that matter.
:::

You cannot. Whatever you block, there is another end. After at most two more moves the snake is complete.

::: theorem Four in a row
If the builder has {g:four stones in a row} and is to move, and if {a:seven certain cells} around them are not blocked, then Snaky is complete after {a:at most three more moves}.
:::

So the question becomes: can the builder force *four in a row with enough space*? A good blocker defends early, so that takes a long plan.

People came close. In 2007 it was shown that Snaky wins if the builder may start with {a:two} stones and not one. It wins on a three-dimensional board, and it loses on a board of 8 by 8. But for the real game nobody knew the answer. In 1979 Martin Gardner had made the puzzle known to the readers of his column. After that it stayed open for more than forty years.

::: precise
Snaky is the hexomino with cells $(0,0), (1,0), (2,0), (3,0), (3,1), (4,1)$. Halupczok and Schlage-Puchta proved in 2007 that it is a winner with handicap one. Ito and Miyagawa gave such a plan in the same year. The board 8 by 8 is a loss by Halupczok and Schlage-Puchta.
:::

::: quiz
Why does the builder need two traps?
- [x] The blocker can close only one per move
- [ ] The snake has two ends
> It is the same trick as in ordinary noughts and crosses.

What was known in 2007?
- [x] With one extra stone at the start, the snake wins
- [ ] The snake wins on 8 by 8
> On a board of 8 by 8 it loses. The open question was the large board without help.
:::

::: recap
Whoever sets two traps at once wins. With four in a row and enough space Snaky cannot be stopped. But can one force the four?
:::
