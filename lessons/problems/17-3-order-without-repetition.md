---
title: Order without repetition
part: 17
blurb: Patterns that never return.
---
Is there anything between "repeats" and "chaos"? Yes. Look at this row of long and short tiles. It follows a strict rule, but **no shift brings it back onto itself**.

::: demo px-golden
Slide the lower row. How well can you make it fit?
:::

You will find shifts that fit very well: 5, 8, 13, 21. These are the Fibonacci numbers, and the {a:golden ratio} is behind it. But something never fits. The row has {g:order without repetition}.

Can tiles **force** something like this? So that you can cover the floor with them, but only without repetition? In 1966 Robert Berger found such a set. It had more than 20,000 different tiles. Then it went down quickly. In the 1970s Roger Penrose needed only two.

::: theorem The hat (Smith, Myers, Kaplan and Goodman-Strauss, 2023)
There is {a:a single tile}, shaped like {g:a hat}, that covers the plane but never with repetition.
:::

David Smith, a retired print technician from England, had found it while playing with paper. The hat has 13 corners. But it must be **turned and flipped**. If you may only slide a tile, then by Bhattacharya's Theorem no such tile made of squares exists.

::: precise
The figure shows a Fibonacci word, a Sturmian sequence. It is not periodic, but every finite piece comes back at bounded distances. Berger's set of Wang tiles showed that the general tiling problem is undecidable.
:::

::: quiz
What is special about the row of long and short tiles?
- [x] It follows a rule and yet never repeats
- [ ] It is laid at random
> Some shifts nearly fit, but none fits perfectly.

What must one be allowed to do with the hat?
- [x] Turn and flip it
- [ ] Break it
> The hat needs copies in several positions, also mirrored ones.
:::

::: recap
Patterns can have strict order without repeating. With the hat, a single tile forces it, if you may turn and flip.
:::
