---
title: A short proof
part: 32
blurb: What was announced in 2026, and how people made it short.
---
In OpenAI's collection, published in October 2026, there is a proof of Seymour's conjecture. A computer has checked it, but its second half is hard to read. Then something happened that one would wish for with every one of these papers.

::: theorem Seymour's second neighbourhood conjecture (announced in 2026)
In {g:every network without following back} somebody has a {a:second circle at least as large as the first}.
:::

On 24 November 2026 Romain Bourneuf, Pierre Charbit, Samuel Coulomb and Stéphan Thomassé published a proof of {a:four pages}. Thomassé is the one with the ranking from lesson 3. They keep the first half, about groups, and replace the second.

## The idea

Start with {g:one group for each person} at the same time, not with a single group. The groups grow, but they {a:keep each other in check}: if Ben is in Anna's group, then Anna must not be in Ben's. So it is again a network without following back.

Before each step the groups first {a:shrink} a little, so that this rule still holds after growing. Now take the state in which the groups together bring as few new people as possible. The four show: shrinking does not raise this number, and growing lowers it. So one could get *below* the smallest possible number. That is a contradiction, and there is no counterexample.

The authors say openly how they worked. They discussed the problem with several AI models. They suggested starting from tournaments, and Claude, the AI model that also helped to write this course, then found the argument. They take full responsibility for the proof.

## Has it been checked?

The theorem has been checked by computer in Lean. And with the short proof, experts have understood the statement and proved it in another way. We found no publication in a journal by 29 December 2026.

## What follows, and what does not

Suppose everybody follows at least {a:a third} of all people *and* is followed by at least a third. Then there are always three people who follow each other in a circle.

::: demo px-threecycle
Look for a round trip of three. When does it stop working?
:::

Is it enough if everybody *follows* a third, without the second condition? Louis Caccetta and Roland Häggkvist suspected this in 1978. As far as we could find, this question is {a:still open}.

::: precise
With $b$ as in lesson 4 the authors minimise $Φ(H) = ∑b(H_v)$ over all oriented supergraphs $H$ of $G$. For the residual $R$, the largest graph with $GR ⊆ H$, they show $Φ(R) ≤ Φ(H)$ and $Φ(R^+) < Φ(R)$. The base case is that $H$ is a tournament. The induction uses Hall's theorem and submodularity.
:::

::: quiz
What did the four mathematicians do?
- [x] They replaced the hard half of the proof with a short argument
- [ ] They found a mistake in the conjecture
> They kept the first half of OpenAI's proof.

What is still open?
- [x] Whether it is enough for a round trip of three that everybody follows a third
- [ ] Whether somebody has a large second circle
> This is the conjecture of Caccetta and Häggkvist from 1978.
:::

::: recap
Seymour's conjecture is proved according to a paper from 2026. Four mathematicians have found a short proof that people can read.
:::
