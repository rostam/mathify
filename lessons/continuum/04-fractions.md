---
title: All fractions in one list
part: 1
blurb: Fractions lie densely everywhere, and still there are no more of them than whole numbers.
---
Between 0 and 1 there is one half. Between 0 and one half there is one quarter. Between any two {g:fractions} there is always another one. So they are packed infinitely densely. Surely there are more of them than whole numbers?

Cantor found that this is not so. The trick is to look at them differently: not on the line, but in a table.

::: demo cx-fractions
Follow the path through the table. Every fraction gets its turn.
:::

In row 1 all fractions have 1 at the bottom, in row 2 they have 2, and so on. The table has no end to the right and none downwards. If you read row by row, you never get out of the first row. But if you go along the {g:diagonals}, each diagonal is finite, and you reach every place.

Some fractions occur twice, such as 1/2 and 2/4. We skip those that have appeared already.

::: theorem Cantor’s theorem on fractions
All {g:fractions} can be written in {g:one list}. There are {a:exactly as many} of them as whole numbers: {a:$ℵ_0$}.
:::

The same path helps in the hotel. If infinitely many buses arrive, each with infinitely many people, put the buses into rows. Then the diagonals tell everybody where to go.

::: precise
$ℕ × ℕ$ is in bijection with $ℕ$, for example by $(m, n) ↦ (m + n)(m + n + 1)/2 + n$. Hence $ℚ$ is countable, and (with countable choice) a countable union of countable sets is countable.
:::

::: quiz
Why does the path go along the diagonals?
- [x] Each diagonal is finite, so every place is reached
- [ ] The diagonals contain only whole numbers
> Row by row, you would never leave the first row.

Between any two fractions lies another one. Does that mean there are more fractions than whole numbers?
- [ ] Yes
- [x] No, how densely something lies says nothing about its size
> Size is only about pairing. Position does not matter.
:::

::: recap
Going along diagonals, you can list all fractions. Lying densely and being numerous are different things.
:::
