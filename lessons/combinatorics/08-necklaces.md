---
title: Necklaces
part: 2
blurb: What counts as the same? Symmetry gives the answer with an average.
---
A necklace has six beads, each pink or yellow. That makes $2^6 = 64$ patterns. But if you turn the necklace, it stays the same necklace. How many different ones are there?

::: demo ac-beads
All the necklaces that no turn makes equal. Compare the average below.
:::

Dividing by 6 does not work, for 64 : 6 is not a whole number. Why? The necklace with six pink beads looks the same after *every* turn. It occurs only once among the 64, not six times.

The right way: go through all the turns. For each one, count the patterns that it {g:leaves unchanged}. Then take the {a:average}.

- Turn by 0 places: all 64 stay the same.
- Turn by 1 or 5 places: only the 2 patterns of one colour.
- Turn by 2 or 4: 4 patterns, for every second bead has to match.
- Turn by 3: 8 patterns, for opposite beads have to match.

Together: 64 + 2 + 4 + 8 + 4 + 2 = 84, and 84 : 6 = {a:14}.

::: theorem Burnside’s Lemma
The number of {g:truly different patterns} is the {a:average number of patterns} that a {g:symmetry} leaves unchanged.
:::

Why is that true? Count the pairs “a turn and a pattern that it leaves alone”. A pattern with much symmetry occurs less often under its turned versions, but it is left alone by correspondingly more turns. Both balance exactly, so every necklace contributes the same amount.

The lemma was not found by William Burnside. Cauchy and Frobenius knew it earlier, and it is sometimes jokingly called “the lemma that is not Burnside’s”. George Pólya made a great tool of it in 1937. He used it to count *molecules*: how many substances are there with the same atoms in a different arrangement?

::: precise
For a finite group $G$ acting on a finite set $X$, the number of orbits is $(1/|G|) ∑ |X^g|$. For necklaces with $n$ beads and $k$ colours this gives $(1/n) ∑ k^{gcd(i, n)}$, summed over $i = 1, …, n$.
:::

::: quiz
Why can you not simply divide 64 by 6?
- [x] Because some patterns look the same after a turn
- [ ] Because one may not turn necklaces
> Symmetric necklaces occur less often among the 64 than the others.

A necklace of 3 beads in 2 colours: the turns leave 8, 2 and 2 patterns unchanged. How many necklaces are there?
- [x] 4
- [ ] 3
> (8 + 2 + 2) : 3 = 4. They have 0, 1, 2 or 3 pink beads.
:::

::: recap
If symmetry makes patterns equal, count what each symmetry leaves unchanged and take the average.
:::
