---
title: From cards to tableaux
part: 3
blurb: A simple rule for sorting that loses nothing.
---
You draw cards with different numbers one after the other. Put them into rows by this rule:

1. If the card is larger than all in the first row, put it at the end.
2. If not, it takes the place of the *smallest number that is larger than it*. The number pushed out goes into the next row, by the same rule.

::: demo ac-insert
Move the slider and watch how a card pushes others down.
:::

On the left the values pile up. They always form a proper tableau. But by pushing you lose the order in which the cards came. So keep a {a:diary} on the right: write down at each step where the new box has appeared. This too is a tableau, and of the same shape.

::: theorem The Robinson–Schensted Correspondence
The {g:orders of $n$ cards} correspond exactly to the {a:pairs of standard tableaux with the same shape} and $n$ boxes.
:::

Why is nothing lost? You can play the film backwards. The diary tells you which box came last. Take out its number and let it push its way *up*, row by row. What falls out at the top is the last card.

Gilbert de Beauregard Robinson described something of the kind in 1938. Craige Schensted rediscovered it in 1961, in a simple form, and Donald Knuth extended it in 1970 to cards with repeated numbers.

There is a surprise hidden here. If you read the shuffle *backwards* in the sense of undoing it, the two tableaux simply {a:swap places}. The rule treats values and times quite differently, and yet both are equals. Nothing in the rule suggests that.

So this innocent card game is a bridge. On one side stand the permutations, on the other pairs of tableaux. In the next two lessons we will cross it twice.

::: precise
RSK is a bijection $w ↔ (P, Q)$ between $S_n$ and pairs of standard tableaux of the same shape. If $w ↔ (P, Q)$, then $w^{-1} ↔ (Q, P)$ (Schützenberger). So involutions in $S_n$ correspond to single tableaux, and $∑ f^λ$ is the number of involutions.
:::

::: quiz
The first row is 2 5 7, and the card 4 comes. What happens?
- [x] It pushes out the 5
- [ ] It pushes out the 7
> 5 is the smallest number that is larger than 4. The 5 goes into the second row.

What is the diary for?
- [x] So that you can recover the order of the cards
- [ ] So that the values are sorted
> Without it many shuffles would lead to the same tableau.
:::

::: recap
Cards pushing each other down give two tableaux of the same shape. The two together contain the whole order of the cards.
:::
