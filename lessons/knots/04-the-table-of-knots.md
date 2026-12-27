---
title: The table of knots
part: 1
blurb: One with three crossings, two billion up to twenty.
---
Tait and his helpers drew knots for years and tried to sort them. Here is the beginning of their table.

::: demo kt-table
Go through the fourteen simplest knots. Turn each one.
:::

The names are simple: {g:5₂} is the second knot with {a:5} crossings. A knot and its mirror image share one entry. Knots that consist of two smaller ones are left out, and you will soon see why.

::: theorem How many knots are there?
With {a:3, 4, 5, 6, 7, 8, 9, 10} crossings there are {a:1, 1, 2, 3, 7, 21, 49, 165} {g:knots}. Up to {a:20} crossings there are {a:2,199,471,680}.
:::

The list up to 20 crossings was completed by computer. Benjamin Burton and Morwen Thistlethwaite calculated it independently, and their numbers agree. That gives confidence, for mistakes are easy to make. For 75 years two entries with ten crossings stood side by side in the tables. In 1974 the lawyer Kenneth Perko moved one into the other, on his living-room floor with a rope. They were the same knot.

The numbers grow quickly: with each additional crossing there are around six times as many. In such crowds you cannot compare by eye. You need invariants that a computer can work out.

By the way, how can one be certain that *all* knots have been found? One lists all possible drawings with a given number of crossings. There are finitely many. Then one sorts out those that show the same knot. The first step is hard work, the second is mathematics.

::: precise
Counts are of prime knots up to mirror image and orientation (OEIS A002863). The Perko pair is $10_{161}$ and $10_{162}$ in Rolfsen’s table. The number of prime knots grows at least exponentially with the crossing number (Ernst and Sumners, 1987).
:::

::: quiz
What does the name 6₂ mean?
- [ ] A knot with 2 crossings and 6 strands
- [x] The second knot in the list of those with 6 crossings
> The order within the group is just a convention.

What did Kenneth Perko discover?
- [x] Two entries in the table were the same knot
- [ ] A knot was missing
> For 75 years nobody had noticed.
:::

::: recap
Knots are sorted by their crossing number. Up to 20 crossings there are over two billion of them.
:::
