---
title: Very many new numbers
part: 5
blurb: Now the line gets longer than the hypothesis allows.
---
One new number is not enough. The line is supposed to end up on rung 2 or higher. So Cohen adds {a:$ℵ_2$} new numbers *at the same time*.

::: demo cx-many
Each column will become a new number. Fill in the table at random, and all columns become different.
:::

Imagine a table with one column for each new number and infinitely many rows. In each cell there will be 0 or 1. As before, one always fixes only {g:finitely many cells}. A wish could be: "Columns 5 and 8 are different." It can always be fulfilled: take a row that is still empty in both, and write 0 in one and 1 in the other.

So in the new world all columns are different. That makes $ℵ_2$ different points on the line. Therefore the line stands {a:at least on rung 2}, and CH is false.

::: theorem Cohen’s Theorem (1963)
There is a {g:world} in which {a:all the rules ZFC} hold and the line has {a:more than $ℵ_1$} points. So CH {a:cannot be proved}.
:::

Is that really all? One worry remains. We count with $ℵ_2$ as it was *in the old world*. Perhaps the new numbers bring along a pairing that turns the old $ℵ_2$ into the new $ℵ_1$, or even into $ℵ_0$. We know from lesson 18 that this can happen! Then nothing would have been gained. That is what the next lesson is about.

In 1966 Cohen received the Fields Medal. He showed his proof to Gödel, who called it a delight to read.

::: precise
Let $P$ be the set of finite partial functions from $ω_2 × ω$ to ${0, 1}$, ordered by extension. If $G$ is $P$-generic, then $∪G: ω_2 × ω → {0, 1}$ is total, and its columns are pairwise different reals. If CH held in $M$, then $c = ℵ_2$ in $M[G]$.
:::

::: quiz
How do you make sure that two columns are different?
- [x] Take a row that is empty in both and fill in different digits
- [ ] Fill one of them with zeros only
> Only finitely many cells are ever filled, so there is always an empty row.

What could still go wrong?
- [ ] There could be too few cells
- [x] The old $ℵ_2$ could have shrunk in the new world
> A new pairing would be enough for that.
:::

::: recap
Cohen adds $ℵ_2$ numbers at once, and all are different. It remains to show that $ℵ_2$ is still $ℵ_2$.
:::
