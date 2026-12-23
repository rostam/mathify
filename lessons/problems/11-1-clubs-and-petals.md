---
title: Clubs and petals
part: 11
blurb: What a sunflower is.
---
Imagine a town with many clubs. Pick three of them and compare the lists of members. Sometimes something neat happens: **whoever is in two of the three clubs is in all three.**

Then the clubs look like a flower. The people who are in all three form {g:the core}. Everybody else belongs to one club only, and these groups are {g:the petals}. The petals do not touch each other.

::: demo px-clubs
Tap the table to let people join or leave. When do the three clubs form a sunflower?
:::

The core may also be empty. Three clubs without a single common member are a sunflower too, with three separate petals.

::: theorem Sunflower
Several {g:sets} form a **sunflower** if any two of them share exactly {a:the same elements}.
:::

So there is an easy test. Go through the people one by one. Each of them must be in **no club, in one club, or in all of them**. A single person who is in exactly two of three clubs destroys the flower.

In 1960 Paul Erdős and Richard Rado asked: if a town has very many clubs, must there be a sunflower somewhere among them?

::: precise
Distinct sets $A_1, …, A_r$ form an $r$-sunflower, or Δ-system, if there is a set $C$ with $A_i ∩ A_j = C$ for all $i ≠ j$. The set $C$ is the core, and the sets $A_i$ without $C$ are the petals.
:::

::: quiz
Three clubs have no common members at all. Are they a sunflower?
- [x] Yes, with an empty core
- [ ] No, the core is missing
> Any two of them share the same elements, namely none.

Anna is in exactly two of the three clubs. What does that mean?
- [x] The clubs are not a sunflower
- [ ] Anna belongs to the core
> The core consists of those who are in all three.
:::

::: recap
In a sunflower, everybody is in at most one of the sets or in all of them. The common part is the core, the rest are petals.
:::
