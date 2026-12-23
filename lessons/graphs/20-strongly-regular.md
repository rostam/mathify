---
title: Everyone has the same number of friends in common
part: 4
blurb: Strict rules, a famous party puzzle and a proof by eigenvalues.
---
Imagine a party with a strict rule: *any two people have exactly one friend in common*. What can the network of friendships look like?

::: demo common
Compare some networks. How many common neighbours does each pair have?
:::

::: theorem The Friendship Theorem (Erdős, Rényi and Sós, 1966)
If {a:any two} people have {a:exactly one friend in common}, then there is {g:one person who is a friend of everybody}.
:::

So the network must be a windmill: triangles that all meet in the same dot. The most famous proof uses eigenvalues. Here is the idea. If there were no such person, it would follow that all have the same number of friends. Then the table squared has a very simple form, and one can calculate all eigenvalues. But they have to add up to zero, since nobody is their own friend. That is only possible for a single triangle.

## Strongly regular networks

Let us relax the rule a little. Everyone has the same number of friends, and:

- two people who are friends have always the same number of common friends;
- two people who are *not* friends also have always the same number of common friends, perhaps a different one.

Such networks are called {g:strongly regular}. The pentagon is one, and so is the Petersen graph.

::: theorem Few notes, strict rules
A {g:strongly regular network} in one piece has {a:only three different eigenvalues}. How often each occurs can be calculated, and the results {a:must be whole numbers}.
:::

This last condition is very strict. Most candidates fail, even if everything else about them seems fine.

::: precise
For parameters $(n, k, λ, μ)$: $A^2 = kI + λA + μ(J - I - A)$. Counting gives $k(k - λ - 1) = (n - k - 1)μ$, and the multiplicities of the two other eigenvalues must be integers.
:::

::: quiz
Which network meets the rule "any two have exactly one friend in common"?
- [x] Three triangles that share one dot
- [ ] A ring of five
> In the ring, two neighbours have no friend in common.

Why do whole numbers matter so much here?
- [x] An eigenvalue cannot occur two and a half times
- [ ] Friends can only be counted in pairs
> If the calculation gives a fraction, the network cannot exist.
:::

::: recap
Strict rules about common friends leave only a few eigenvalues. Their numbers must be whole, and that rules out most candidates.
:::
