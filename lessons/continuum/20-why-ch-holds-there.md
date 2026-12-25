---
title: Why the hypothesis holds in the tidy world
part: 5
blurb: Count the floors, count the descriptions, and you are done.
---
Why does the line in Gödel’s world stand on rung $ℵ_1$? You can really understand the reason, because we have all the pieces.

::: demo cx-tower
Climb the tower. On each floor, a list of new points of the line is added.
:::

**First step: one floor brings only a list.** What is added on a floor needs a description. A description is a finite text (lesson 5), together with finitely many things from the floors below. While the floors below contain only countably much, there are only {a:countably many} descriptions.

**Second step: after $ℵ_1$ floors it is over.** This is the deep part. A point of the line could turn up for the first time on a floor with an incredibly high number. Gödel showed that this does not happen. Take the little that is needed to describe the point and form a small, countable world from it, as in the last lesson of part 4. Push it together so that there are no gaps. What comes out is again a floor of the same tower, but with a {g:countable number}. And the point is on it.

::: theorem Gödel’s Condensation Lemma
A {g:small world} that looks just like {g:a floor of the tower} becomes, once {g:pushed together}, itself {g:a floor of the tower}.
:::

**Third step: multiply.** There are {a:$ℵ_1$} floors with countable numbers, and each brings at most {a:$ℵ_0$} points. Altogether that is at most $ℵ_1 · ℵ_0 = ℵ_1$ points. And Cantor says that there are at least $ℵ_1$. So there are exactly {a:$ℵ_1$}. Done!

So we have the first half: *if the rules ZFC could disprove CH, they would contradict themselves.*

::: precise
If $X$ is an elementary submodel of $L_λ$ for a limit ordinal $λ$, then its transitive collapse is $L_β$ for some $β ≤ λ$. Hence every real in $L$ lies in $L_{ω₁}$, and $|L_{ω₁}| = ℵ_1$. The same argument gives GCH in $L$.
:::

::: quiz
Why does one floor bring only countably many new points at first?
- [x] There are only countably many descriptions
- [ ] The floors are too small to hold more
> Everything new needs a finite text about countably many things.

What does the condensation lemma do?
- [x] It brings every point down to a floor with a countable number
- [ ] It makes the line shorter
> So $ℵ_1$ floors are enough.
:::

::: recap
In Gödel’s world, $ℵ_1$ floors with $ℵ_0$ points each make $ℵ_1$ points. So CH holds there.
:::
