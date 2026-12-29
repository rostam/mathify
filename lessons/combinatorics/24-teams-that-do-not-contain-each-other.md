---
title: Teams that do not contain each other
part: 5
blurb: How many clubs can there be if none may swallow another?
---
Four people form teams. The rule: no team may be contained in another. If Anna and Ben are a team, then Anna alone may not be one, and neither may Anna, Ben and Clara. How many teams are possible?

::: demo ac-teams
Tap teams to choose them. Can you find six? And seven?
:::

All pairs together make 6, and it works, for no pair contains another. Can one do better by mixing single people, pairs and threes?

::: theorem Sperner’s Theorem (1928)
Among $n$ people, the largest number of {g:teams of which none contains another} is reached by {a:all teams of the middle size}.
:::

For 4 people that is 6, for 10 people 252.

The loveliest proof takes three lines. Let the people enter an empty room one by one. There are 4! = 24 orders in which they can do so. In each order, the room holds growing teams: first nobody, then one, then two and so on. Since none of your teams contains another, {g:at most one} of them can appear in each order. A team of two people appears in $2 · 2 = 4$ of the 24 orders, which is one sixth. For all other sizes the share is *larger*. If the shares together are at most 1, there can be no more than 6 teams.

So where is the algebra? This proof does without. But for many other orders no such trick is known. There one uses {a:tables of numbers} that lead from one level to the next, and shows with symmetry or geometry that nothing is lost on the way to the middle. In 1980 Richard Stanley solved a problem of Erdős and Moser in this way, on how often sums of different numbers can be equal. He used deep theorems on the shape of spaces. For years there was no simpler proof, until it was found that a little linear algebra does the job.

::: precise
LYM inequality: for an antichain $F$ in the Boolean lattice $B_n$, the sum of $1/C(n, |A|)$ over $A ∈ F$ is at most 1. Stanley’s approach uses the hard Lefschetz theorem, which gives order-raising operators $U^{n-2i}$ that are invertible, and hence the strong Sperner property.
:::

::: quiz
How many teams at most with 5 people?
- [x] 10
- [ ] 16
> The middle sizes are 2 and 3, and there are 10 teams of each.

Why can at most one of your teams appear in one order of entering?
- [x] Because the teams in the room contain one another
- [ ] Because the room is small
> Of two that appear, the earlier one would be contained in the later one.
:::

::: recap
If no team may contain another, the best choice is all teams of the middle size. Behind this lies the question of how levels of an order fit together.
:::
