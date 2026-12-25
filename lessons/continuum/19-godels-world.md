---
title: Gödel’s tidy world
part: 5
blurb: A world that contains only what can be described.
---
What does the rule "form the set of all selections" really give you? Finite selections, all even numbers, all primes, …. But also selections that follow no rule at all? The rules do not say so clearly. Gödel used this freedom.

::: demo cx-rules
Some selections have a short description. Others look as if a coin had been tossed.
:::

He built a world with the strictest admission policy possible: {g:only what can be described gets in}. It grows floor by floor. On each new floor you may add precisely those sets that can be described by a formula which speaks only of the floors below. The floors are numbered by the ordinal numbers of lesson 11, so there are very, very many of them.

::: theorem Gödel’s Theorem on the constructible world (1938)
The world {g:$L$} of all {g:describable sets} obeys {a:all the rules ZF}. In addition, the {a:axiom of choice} holds in it, and so does the {a:continuum hypothesis}.
:::

That the axiom of choice holds is easy to see. Everything in $L$ has a description and a floor number. So all of it can be lined up: lower floors first, and on the same floor according to the description. Then there is no need to "choose", since you can always take the first.

Nobody is forced to believe that $L$ is the *true* world of sets. Most set theorists even think it is too poor. But that does not matter for the proof. A world in which CH holds is enough to show: the rules cannot disprove CH.

::: precise
$L_0 = ∅$, $L_{α+1} = Def(L_α)$, $L_λ = ∪_{α<λ} L_α$, $L = ∪ L_α$. $L$ is the smallest inner model of ZF: it contains all ordinals. The statement "all sets are constructible" is called $V = L$.
:::

::: quiz
Which sets are in Gödel’s world?
- [x] Those that can be described by formulas about earlier floors
- [ ] All sets that anyone can imagine
> It is the most economical world with all ordinal numbers.

Is Gödel’s world the true one?
- [ ] Yes, that has been proved
- [x] That does not matter for the proof, since a single world with CH is enough
> A world in which CH holds shows that nobody can disprove it.
:::

::: recap
Gödel’s world $L$ lets in only what can be described. All the rules hold in it, and CH does too.
:::
