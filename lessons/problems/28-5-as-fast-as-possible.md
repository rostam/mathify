---
title: As fast as possible
part: 28
blurb: What was announced in 2026.
---
How many Thorp shuffles does the whole deck need? For {g:$2^d$ cards} the first good answer was {a:$d^{44}$}. That was in 2005, by Ben Morris. For 1,024 cards this would be a number with 45 digits. Then the power sank: 29, 4, 3. And on 3 October 2026 Yunjiang Jiang published 5/3.

::: theorem Thorp's shuffle (announced in 2026)
For decks of {g:$2^d$ cards} {a:a fixed number times $d$} shuffles are enough.
:::

It cannot be done essentially faster, as a count shows.

::: demo px-bits
Choose the size of the deck. How many shuffles are needed at the very least?
:::

Each shuffle uses one coin toss per pair. After few shuffles there are fewer sequences of tosses than orders. Then **not all orders can occur**. From this it follows that one needs at least about {a:$2d$} shuffles.

## First most, then all

The proof has two stages. First it shows that after about 200 times $d$ shuffles {g:seven eighths of the cards} lie nearly at random. In the second stage it transfers this to the whole deck, with the theory of symmetries.

## Has it been checked?

The theorem has been checked by computer in Lean. We found no comments by experts by 23 December 2026. The number in the proof is {a:1,600 times $d$}. For a real deck that is far more than necessary. The theorem says how the number **grows**, not how often you should shuffle at home.

## What is still open

- How large is the fixed number really? Between 2 and 1,600 nearly everything is possible.
- What about decks whose size is not a power of two, such as 52?
- Is there a cutoff here too?

::: quiz
Why are fewer than about $2d$ shuffles not enough?
- [x] There are too few coin tosses for all the orders
- [ ] The cards get too warm
> A simple count is enough for this.

What does the number 1,600 mean for card players?
- [x] Hardly anything, for it is only a rough upper limit
- [ ] One must shuffle 1,600 times
> The proof was not aimed at a good number.
:::

::: recap
According to a paper from 2026 Thorp's shuffle mixes as fast as is conceivable, up to a fixed factor. This holds for decks with a power of two of cards.
:::
