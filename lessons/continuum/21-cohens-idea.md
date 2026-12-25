---
title: Cohen adds a number
part: 5
blurb: How to put a new number into a finished world without breaking anything.
---
Now for the other half. We need a world in which the line has *more* than $ℵ_1$ points. For 25 years nobody knew how to get one. Then came Paul Cohen, who was 29 and not a logician.

His idea: start from a countable world and {g:add new points}. That is like adding a solution of $x^2 = -1$ to the usual numbers. But there is a danger. A carelessly chosen number could carry secret information, such as a list that would make the whole world collapse. So the new number must be as *unremarkable* as possible.

::: demo cx-cohen
Digit by digit a new number arises. One wish after another is fulfilled.
:::

How do you get an unremarkable number? Write down all {a:wishes} that can be stated in the old world. For example: "The number differs from old number 17." Or: "Somewhere there are ten ones in a row." A wish only counts if it can {g:always still be fulfilled}, whatever digits are already fixed. Now fulfil them one after another. Each time you only have to fix {g:finitely many more digits}.

::: theorem Generic numbers exist (Cohen, 1963)
For every {g:countable world} there is a {g:number that fulfils all wishes} of this world. It is {g:not in the old world}.
:::

Since the old world is countable, it has only countably many wishes. So each gets its turn. And the result is new, because it differs from every old number.

The finite pieces are called {g:conditions}, and Cohen called his method {g:forcing}. For whatever will be true in the new world is already forced by a finite piece. So the inhabitants of the old world can predict what will be true in the new one, although they never see the new number itself.

::: precise
Let $M$ be a countable transitive model and $P ∈ M$ a partial order. A filter $G ⊆ P$ is generic if it meets every dense subset of $P$ that lies in $M$. Such $G$ exist (Rasiowa–Sikorski), and $M[G]$ is the smallest transitive model of ZFC containing $M ∪ {G}$. Truth lemma: $M[G] ⊨ φ$ exactly when some $p ∈ G$ forces $φ$.
:::

::: quiz
Which wishes must the new number fulfil?
- [x] Those that can still be fulfilled whatever digits are already fixed
- [ ] All wishes that anyone can think of
> "The first digit is 1" would not count, because the first digit could already be 0.

Why does fulfilling them one after another work?
- [ ] There are only finitely many wishes
- [x] The old world is countable, so the wishes form a list
> That is why Cohen starts with one of Skolem’s small worlds.
:::

::: recap
Cohen builds a new number from finite pieces and fulfils all wishes of the old world. So it is new and still harmless.
:::
