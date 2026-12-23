---
title: How mixed is mixed?
part: 28
blurb: A deck has a memory.
---
A deck of 52 cards can lie in {a:52 × 51 × 50 × … × 1} orders. This is a number with 68 digits. If you shuffle well, you hold an order in your hand that most likely **nobody has ever held before**.

But how often must you shuffle? The usual way: cut the deck into two halves and let them {g:riffle} into each other.

::: demo px-riffle
Shuffle several times. How long can you still see the old order?
:::

After one shuffle one can clearly see the two halves. After three there are still long runs of neighbouring colours. Only later does the picture become even.

::: theorem Shuffling works
If every shuffle is {a:random in the same way} and {g:all orders} can be reached, then in the end {a:every order is equally likely}, provided the shuffle does not go back and forth in a fixed rhythm.
:::

So in the end everything becomes well mixed. The question of this course is: **how fast?** This matters not only for card players. Computers shuffle too, when they encrypt data, simulate the weather or try out new medicines.

::: precise
Shuffling is a random walk on the group of all $n!$ permutations. If the set of possible shuffles generates the group and the walk is aperiodic, the distribution converges to the uniform one.
:::

::: quiz
How many orders does a deck of 52 cards have?
- [x] A number with 68 digits
- [ ] 52 × 52
> The product 52 × 51 × 50 and so on is unimaginably large.

What does "well mixed" mean?
- [x] Every order is equally likely
- [ ] No two neighbours stay together
> In a well mixed deck a few neighbours do stay together, by chance.
:::

::: recap
Shuffling leads to a state in which all orders are equally likely. We ask how many shuffles are needed.
:::
