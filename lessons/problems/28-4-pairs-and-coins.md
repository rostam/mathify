---
title: Pairs and coins
part: 28
blurb: Thorp's shuffle.
---
Edward Thorp became famous because he showed how to win at blackjack. In 1973 he described a shuffle that is ideal for computers.

Cut the deck exactly in half. Now take the first card of {g:the left half} and the first of {g:the right half}. {a:Toss a coin} for which comes first. Do the same with the second cards, and so on.

::: demo px-thorp
Shuffle and follow the yellow card. How are the colours mixed?
:::

With 16 cards a single card is **perfectly random after only 4 shuffles**. Each shuffle decides with one toss about one digit of its place, written in the system with base 2. After 4 tosses the place is completely random.

::: theorem One single card
In a deck of {g:$2^d$ cards}, after {a:$d$ Thorp shuffles} each single card is in every place {a:with the same chance}.
:::

But this does not mean that the deck is mixed! The cards **know something about each other**: after one shuffle, for example, the partners still lie side by side. It is like with dancers. Each can stand anywhere, and yet they may still dance in pairs.

::: precise
Number the places from 0 to $2^d − 1$ in binary. A Thorp shuffle moves the first digit to the end and replaces it by a fair coin, with opposite coins for the two partners. After $d$ steps all digits are fresh.
:::

::: quiz
How many tosses does one Thorp shuffle of 16 cards need?
- [x] 8
- [ ] 1
> One for each of the eight pairs.

What is not yet achieved after $d$ shuffles?
- [x] The order of the whole deck is random
- [ ] The place of a single card is random
> Single cards are mixed, but they still depend on one another.
:::

::: recap
In Thorp's shuffle a coin decides for each pair. Single cards are soon random. The whole deck takes longer, and it was unclear how much.
:::
