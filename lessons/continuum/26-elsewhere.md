---
title: Where the question turns up
part: 6
blurb: Smooth functions, wild rules and a learning machine all depend on the continuum.
---
One might think that CH only matters to people who study infinity. But now and then it turns up where nobody expected it.

::: demo cx-values
Nine functions. How many different values do they have at one place?
:::

**Smooth functions.** In the 1960s John Wetzel asked: take a collection of very smooth (analytic) functions, so that at *each* place they have only countably many different values altogether. Must the collection then be countable? Paul Erdős found the answer in 1964, and it was a surprise.

::: theorem Erdős’s Theorem on Wetzel’s Problem (1964)
The answer is {a:yes} {a:exactly if CH is false}. If CH is {a:true}, there are {g:uncountably many smooth functions} with only {a:countably many values} at each place.
:::

So a harmless question about functions *is* the continuum hypothesis in disguise.

**Wild rules.** Take all continuous functions on an interval. Is every calculating rule on them, if it respects plus and times, automatically continuous? If CH holds, then no, as Garth Dales and Jean Esterle showed independently in the 1970s. But there are also worlds in which the answer is yes, by a result of Robert Solovay and Hugh Woodin.

**Learning.** In 2019 five researchers described a learning task for a machine: from a few random examples, find a finite set that catches nearly everything. Whether this can be done in principle depends on the rung of the line. If it is one of $ℵ_1, ℵ_2, ℵ_3, …$, then yes. If it is above all of these, then no. This is a statement about idealized learners with arbitrary functions. No real program is affected.

::: precise
Wetzel: a family $F$ of analytic functions on a common domain such that ${f(z) : f ∈ F}$ is countable for each $z$. Kaplansky’s problem: is every algebra homomorphism from $C([0, 1])$ into a Banach algebra continuous? Learning: the class of finite subsets of $[0, 1]$ is weakly EMX-learnable exactly if $c < ℵ_ω$ (Ben-David, Hrubeš, Moran, Shpilka and Yehudayoff).
:::

::: quiz
What did Erdős show?
- [x] Wetzel’s question has the answer yes exactly if CH is false
- [ ] Wetzel’s question has no connection with CH
> So with the usual rules it cannot be decided.

Will your phone learn worse if CH is false?
- [ ] Yes
- [x] No, the result is about idealized learners, not real programs
> Real programs work with finitely many numbers.
:::

::: recap
Questions about functions, rules and learning can be the continuum hypothesis in disguise.
:::
