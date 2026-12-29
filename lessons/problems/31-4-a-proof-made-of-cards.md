---
title: A proof made of cards
part: 31
blurb: How a long plan is put together from small ones.
---
How do you write down a plan that works against *every* opponent? The number of possible games is unimaginably large. The trick is to remember only what matters.

A {g:card} says three things:

- These {g:stones} must be yours.
- In this {g:region} there must be no block.
- Then you win within so many {a:moves}.

What lies outside the region does not matter at all.

::: demo px-cards
Go through the cards. Dots: your stones. Pale: must be free. Yellow: your next move.
:::

Now comes the step that carries everything. Take a cell, and look at several cards that you could use afterwards. Your opponent can place only *one* block. If there is no cell that lies in {g:all} the regions at once, then {a:at least one card stays untouched}. So you have a new card, with one move more.

::: theorem How cards are combined
Take {g:a cell} and choose cards for afterwards. If {g:the regions have no free cell in common}, then {a:one block cannot spoil them all}. So this gives {a:a new card that wins as well}.
:::

If the regions do have cells in common, you simply demand that those stones are already yours.

In this way one climbs from easy cards to difficult ones. The goal is a card that demands {a:no stones at all}: it works on the empty board. The paper from 2026 needs {a:728} cards for this. The last one has a region of 251 cells and says: win within {a:21} moves.

::: precise
A card is a triple $(A, T, h)$. From cards $(A_i, T_i, h_i)$ and a cell $p$ one gets $T$ = $p$ together with all $T_i$, $A$ = all $A_i$ and what all the $T_i$ have in common, without $p$, and a height $h$ one larger than the largest $h_i$. Similar proof trees were used by Nándor Sieben in 2008.
:::

::: quiz
What does the card say about blocks outside its region?
- [x] They do not matter
- [ ] They make winning impossible
> That is why a card covers a huge number of positions at once.

What is special about the last card?
- [x] It demands no stones, so it works from the start
- [ ] It has the smallest region
> Its region with 251 cells is actually the largest.
:::

::: recap
A card says which stones you need and which region must be free. Cards can be combined, and 728 of them lead to the empty board.
:::
