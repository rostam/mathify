---
title: A game of cards
part: 11
blurb: Sunflowers in a famous card game.
---
Perhaps you know the card game **SET**. Each card has four features: number, colour, shape and filling. For each feature there are three possibilities. Three cards form a "set" if every feature is **the same on all three or different on all three**.

::: demo px-cards
Tap three cards. Is each feature all the same or all different?
:::

That is exactly the sunflower rule. Think of a card as a club whose members are "red", "two", "oval" and "striped". A feature that two cards share and the third does not is like a person who is in exactly two of three clubs.

::: theorem Cards without a set (Pellegrino, 1971)
Among the {a:81 cards} you can lay down {a:20} without {g:a set}. With 21 cards there is always one.
:::

What if the cards had 10 features, or 1,000? The number of cards without a set grows, but only by a fixed factor that is **smaller than 3**. This was found in 2016 by Ernie Croot, Vsevolod Lev and Péter Pál Pach, and then by Jordan Ellenberg and Dion Gijswijt. The proof takes barely a page, and experts had not seen it coming.

It also solved a sister question of the sunflower problem, in which the town is small. The question of Erdős and Rado, with towns of any size, stayed open.

::: precise
A cap set is a subset of $F_3^n$ without three points on a line. Its largest size in dimension 4 is 20. Ellenberg and Gijswijt: at most $2.756^n$ up to a constant. By a result of Alon, Shpilka and Umans this implies the Erdős–Szemerédi sunflower conjecture for three petals.
:::

::: quiz
Two cards are red, the third is green. Can they form a set?
- [x] No
- [ ] Yes, if everything else fits
> For every feature the rule is: all the same or all different.

What does the card game have to do with sunflowers?
- [x] It is the same rule, for sets of features
- [ ] The cards show flowers
> A feature shared by exactly two cards spoils everything.
:::

::: recap
In the game SET you look for sunflowers without knowing it. There, a bound with a fixed factor has been known since 2016.
:::
