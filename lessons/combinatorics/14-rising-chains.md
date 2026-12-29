---
title: Rising chains
part: 3
blurb: Even in the greatest disorder there is order, and we know how much.
---
Shuffle 100 numbered cards and lay them in a row. Go from left to right and pick out cards whose numbers keep growing. You may skip as many as you like. How long a chain can you find?

::: demo ac-rising
Each dot is a card: its place to the right, its number upwards. Shuffle several times.
:::

It is always about 20, hardly ever 10 or 30. Where does that come from? From the tableaux!

::: theorem Schensted’s Theorem (1961)
The length of the {g:longest rising chain} is the {a:length of the first row} of the tableau from lesson 13. The {g:longest falling chain} is the {a:length of the first column}.
:::

Curtis Greene showed in 1974 what the other rows mean: the first two rows together say how many cards you can cover with *two* rising chains, and so on.

A small consequence: a shape with 10 boxes cannot fit into a square of 3 by 3. So among any 10 different numbers in any order there are always 4 that rise, or 4 that fall. This is the theorem of Paul Erdős and George Szekeres from 1935.

## The typical shape

If you shuffle $n$ cards, a random shape appears. In 1977 Anatoly Vershik and Sergei Kerov, and at the same time Benjamin Logan and Lawrence Shepp, found out that it is hardly random at all. For large $n$ its edge almost always follows *one and the same* smooth curve. From this follows the length of the first row: about {a:$2√n$}. For 100 cards that is 20, a little less in practice.

And the small deviations? Jinho Baik, Percy Deift and Kurt Johansson solved this in 1999. They follow a curve that was known from physics, from the energy levels of heavy atomic nuclei. The same curve describes how a coffee stain grows and how bacteria spread. Nobody had expected to meet it when sorting cards.

::: precise
If $L_n$ is the longest increasing subsequence of a uniformly random permutation, then $L_n/√n → 2$, and $(L_n - 2√n)/n^{1/6}$ converges to the Tracy–Widom distribution of the largest eigenvalue of a random Hermitian matrix.
:::

::: quiz
What does the first row of the tableau tell you?
- [x] The length of the longest rising chain
- [ ] The first cards of the shuffle
> The numbers in the row do not themselves have to be such a chain. Only the length is right.

You shuffle 400 cards. About how long is the longest rising chain?
- [ ] 20
- [x] 40
> Twice the square root of 400 is 40. In practice it is slightly less.
:::

::: recap
The first row of the tableau measures the longest rising chain. In $n$ shuffled cards it has about $2√n$ cards.
:::
