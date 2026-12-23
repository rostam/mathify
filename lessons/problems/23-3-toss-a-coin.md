---
title: Toss a coin
part: 23
blurb: Proof by chance.
---
How do you find a large party **without** a big group of friends or strangers? One could think hard about it. In 1947 Paul Erdős had a wild idea: **toss a coin** for every pair.

Then count how many groups of one colour are to be expected on average. If the average is {a:less than 1}, then at least one party must have none at all. For if every party had at least one, the average could not be below 1.

::: demo px-coin
Choose the sizes. Is the average below 1?
:::

So such a party exists, although nobody has seen it. The proof does not show it to you. It only says that it is there.

::: theorem Erdős (1947)
There are parties with {a:more than $2^{k/2}$ guests} without {g:$k$ mutual friends or $k$ mutual strangers}.
:::

This way of proving is called the probabilistic method. Strange but true: for large sizes nobody can **build** a party that is as good as one from coin tosses. Finding hay in a haystack is hard when you can only ever name needles.

::: precise
The expected number of single-coloured groups of size $k$ among $n$ dots is $C(n, k) × 2^{1 − k(k−1)/2}$. If it is less than 1, then $r(k, k) > n$. The upper limit was about $4^k$ for a long time. In 2023 it was lowered to a power with a smaller base for the first time.
:::

::: quiz
What follows if the average is below 1?
- [x] At least one party has no such group
- [ ] No party has such a group
> If each had one or more, the average would be at least 1.

What does the proof not deliver?
- [x] An example that one can look at
- [ ] Certainty
> It is a complete proof that such a party exists. It just does not show one.
:::

::: recap
Random parties have few large groups. From the average it follows that good parties exist, even if nobody can name one.
:::
