---
title: The last in the ranking
part: 32
blurb: When everybody has played everybody.
---
One case was solved early: the {g:tournament}. Everybody plays everybody once, and there is no draw. Draw an arrow from the winner to the loser. Now there is an arrow between any two people.

David Fisher proved the conjecture for tournaments in 1996 with a calculation of chances. In 2000 Frédéric Havet and Stéphan Thomassé found a wonderfully simple way. It uses {g:a ranking}.

Put the players in a row so that as few arrows as possible point {a:against the order}, that is, from someone further back to someone further forward.

::: demo px-ranking
Look at the last player in the best order. Then try another order.
:::

::: theorem The last one has the property (Havet and Thomassé, 2000)
Put a {g:tournament} in an {a:order with as few arrows against it as possible}. Then the {g:last player} has a {a:second circle at least as large as the first}.
:::

Why just the last one? Whoever stands last in a best order has not simply been put there. If the last player had beaten more than half of those in a stretch just before the end, one could move them forward and get a better order. So the wins of the last player are {a:spread thinly}, and for each beaten player there is another who can be reached through someone.

But in a general network *many arrows are missing*. Two people may have nothing to do with each other. Then the argument has holes, and nobody could fill them for a quarter of a century.

::: precise
A median order maximises the number of forward arcs. Its last vertex is called a feed vertex. The proof is by induction with the local property that in each interval the last vertex has at least as many in-neighbours as out-neighbours. Fisher proved Dean's conjecture, as the tournament case is known, with a losing density from Farkas' lemma.
:::

::: quiz
What is special about a tournament?
- [x] There is an arrow between any two people
- [ ] There is always a clear best player
> There can be round trips in it: A beats B, B beats C and C beats A.

Who has the property in a best order?
- [x] The last one
- [ ] The first one
> The first one often beat many, and then there is little left for the second circle.
:::

::: recap
In a tournament you find the right person by making a ranking with as few arrows against it as possible. The last in the ranking has the property.
:::
