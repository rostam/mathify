---
title: A wall of bricks
part: 31
blurb: How to block forever without thinking.
---
How do you prove that somebody can *never* build a square, not even on an endless board after a million moves? With a trick that a child can learn.

Cover the board in your mind with {g:bricks} of two cells each, as in a wall. Whenever the builder takes one half of a brick, {a:take the other half}. That is all.

::: demo px-bricks
Try to build a square of 2 by 2 cells. Watch the bricks.
:::

Now look at any square of four cells. Wherever it lies, it contains {g:a whole brick}. But the builder never gets both halves of a brick. So no square can ever be completed.

::: theorem The brick trick
If {g:every possible position} of an animal contains {a:a whole brick}, then the {g:animal} is a loser.
:::

Different animals need different walls. With only {a:five} patterns of bricks one can defeat all the losers that are known. And whoever contains a loser is a loser too: if you cannot build the square, you cannot build anything that contains a square.

In this way almost everything was settled by 1979. All animals with seven or more cells lose. Only {a:eleven} small ones are certain winners. And one single animal was left over, on which no wall worked.

::: precise
Such a strategy is called a pairing strategy. Harary counted twelve basic losers, that is, losers that contain no smaller loser. Harborth and Seemann showed in 1997 that no paving by dominoes defeats Snaky. Csernenszky, Martin and Pluhár later proved without a computer that no pairing of cells does.
:::

::: quiz
Why does the brick trick work against the square?
- [x] Every square contains a whole brick
- [ ] The blocker is one move ahead
> Of each brick the builder gets only one half.

An animal contains the square of four cells. What follows?
- [x] It is a loser
- [ ] Nothing at all
> Whoever builds the large animal has also built the square, and that cannot be done.
:::

::: recap
If you always answer in the same brick, you block every animal that contains a whole brick wherever it lies. This settled almost all animals.
:::
