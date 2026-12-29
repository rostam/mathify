---
title: A game with animals
part: 31
blurb: Noughts and crosses, but with other shapes.
---
Noughts and crosses soon gets boring, since nobody wins if both pay attention. In 1977 the mathematician Frank Harary changed two things. The board is {g:as large as you like}. And the goal is not three in a row but {g:a shape made of cells}, which he called an *animal*.

One player builds, the other blocks. They take turns, one cell each. The builder starts and wins as soon as the animal is complete, no matter how it is turned or mirrored.

::: demo px-animals
Choose an animal and try to build it. The computer blocks as well as it can with a simple rule.
:::

With {g:El} you win in {a:3} moves. {g:Tippy} and {g:Elly} work too if you set two traps at once. But {g:Fatty}, the square of four cells, will not come out, however long you try.

::: theorem Winners and losers
Every {g:animal} is one of two kinds. Either the builder has {a:a plan that always works}, or the blocker has {a:a plan that always works}. There is nothing in between.
:::

So the question is not who plays better. For each animal the answer is fixed. You only have to find it.

::: precise
This is the Maker–Breaker, or weak, achievement game for a polyomino on the square lattice. If Maker has no winning strategy, then Breaker can prevent the polyomino forever, since Maker's wins happen after finitely many moves. In the strong game both players try to build. There the second player can never have a winning strategy.
:::

::: quiz
What does the second player want in this game?
- [x] Only to block
- [ ] To build the same animal first
> There is also a game in which both build. It is even harder to understand.

An animal is a "loser". What does this mean?
- [x] The blocker can always prevent it
- [ ] Nobody has built it yet
> It is a statement about the best possible play, not about single games.
:::

::: recap
In Harary's game one player builds a shape and the other blocks. For each shape it is fixed who can win.
:::
