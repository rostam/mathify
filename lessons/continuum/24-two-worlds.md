---
title: Two worlds, one set of rules
part: 5
blurb: What it means that a question is independent, and what it does not mean.
---
Now both halves fit together. In Gödel’s world CH is true. In Cohen’s world it is false. Both obey the same rules.

::: demo cx-worlds
Compare the worlds. What changes, and what stays the same everywhere?
:::

::: theorem The Independence of the Continuum Hypothesis (Gödel 1938, Cohen 1963)
If the {g:rules ZFC} are free of contradictions, then {a:CH can neither be proved nor disproved} from them.
:::

Soon after Cohen, Robert Solovay found that almost anything goes. The line can stand on rung 1, 2, 3, 17 or $ℵ_{ω+1}$. Only the rungs that König’s theorem forbids are excluded.

## Three misunderstandings

**"So CH is both true and false."** No. In each single world it is either true or false. The rules just do not say in which world we live.

**"Perhaps someone will still find a proof."** No, not with these rules. That is a proved theorem. In 2019 Jesse Michael Han and Floris van Doorn even had a computer check it, step by step.

**"Then nothing in mathematics is certain any more."** On the contrary. Whatever has been proved holds in *all* these worlds. And it is even known that questions about whole numbers, such as the one on twin primes, are not affected by CH. If you can prove them with CH, you can also prove them without it.

::: precise
If Con(ZF) holds, then so do Con(ZFC + GCH) and Con(ZFC + $c = ℵ_2$). Solovay: if GCH holds in $M$ and $κ$ is a cardinal with $κ^{ℵ_0} = κ$ in $M$, then there is a ccc extension with $c = κ$.
:::

::: quiz
What does "independent" mean here?
- [x] The rules can neither prove nor disprove the statement
- [ ] Nobody has found a proof yet
> It has been proved that there is none.

Does CH affect whether there are infinitely many twin primes?
- [ ] Yes, twin primes depend on the world
- [x] No, statements about whole numbers can be proved without CH if they can be proved with it
> Gödel’s world has the same whole numbers as ours.
:::

::: recap
CH is true in one world and false in another, with the same rules. So the rules do not decide it.
:::
