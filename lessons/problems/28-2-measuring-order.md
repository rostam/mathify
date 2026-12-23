---
title: Measuring order
part: 28
blurb: A bet against the dealer.
---
How do you measure how well a deck is mixed? With {a:a bet}. Someone knows the old order and may bet on the new one. If all orders are equally likely, there is no advantage. **The greatest possible advantage tells how badly the deck is mixed.**

Let us look at a tiny deck with 4 cards and a very simple shuffle: take the top card and put it {g:anywhere}. There are 24 orders.

::: demo px-orders
Shuffle step by step. How likely is each of the 24 orders?
:::

At first a single bar has everything. Then the bars even out. The number below shows {a:the distance} from the perfect mix, from 100 percent down to 0.

::: theorem Top card to a random place (Aldous and Diaconis, 1986)
A deck of {g:$n$ cards} is well mixed with this shuffle after about {a:$n × ln n$} steps.
:::

The proof is a gem. Watch the card at the very bottom. It slowly rises, since cards are put below it. And **all orders of the cards below it are equally likely**. When it has come to the top and is itself put somewhere at random, everything is perfectly mixed.

::: precise
The distance is the total variation: half the sum of $|P(g) − 1/n!|$ over all orders $g$. For 52 cards the expected time until the bottom card has risen and been inserted is about 236 steps.
:::

::: quiz
What does the distance measure?
- [x] The greatest advantage in a bet
- [ ] The number of cards that lie in the wrong place
> With distance 0 nobody can bet better than by chance.

Why does one watch the bottom card?
- [x] The cards below it are perfectly mixed
- [ ] It is the most valuable
> When it reaches the top, this is true for the whole deck.
:::

::: recap
The distance from the perfect mix is the greatest advantage in a bet. With a very simple shuffle one can follow exactly how it falls.
:::
