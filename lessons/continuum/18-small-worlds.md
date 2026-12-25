---
title: Small worlds with large infinities
part: 4
blurb: Skolem’s paradox: a countable world that believes in the uncountable.
---
A "world of sets" sounds enormous. But it can be surprisingly small.

In 1922 Thoralf Skolem noticed something odd. If there is any world at all in which the rules ZFC hold, then there is also one that is {a:countable}. All its sets together fit into one list. But inside this world, Cantor’s theorem holds as well: there is a line whose points *cannot* be listed. How can that be?

::: demo cx-view
Look at the same small world from inside and from outside.
:::

The answer is that "countable" means: there is a list. A list is itself a set. From *outside* we see a list of all points of that world’s line. But this list is {g:not a member of the small world}. The inhabitants look for it and do not find it. They say, quite rightly: "Our line cannot be listed."

::: theorem The Löwenheim–Skolem Theorem
If {a:rules} written in a {a:countable language} hold in {g:some infinite world}, then they also hold in a {g:countable world}.
:::

So "how large" is not a property of a set alone. It depends on which *pairings* exist in the world. If a pairing is missing, two sets look different in size. If one is added, they suddenly are equal.

You may already guess where this leads. Cohen will take a small world and carefully *add* something from outside. From outside there is plenty to add, because the small world has only countably many points of the line, and we know far more.

::: precise
Every infinite structure for a countable language has a countable elementary substructure (this uses a weak form of choice). Applied to a model of ZFC and followed by a Mostowski collapse, if the model is well-founded, this gives a countable transitive model $M$. Then $ℝ ∩ M$ is countable, but no enumeration of it lies in $M$.
:::

::: quiz
Why do the inhabitants think that their line is uncountable?
- [x] The list of its points does not belong to their world
- [ ] They cannot count
> From outside we see the list. Inside it does not exist.

What does the size of a set depend on?
- [ ] Only on the set
- [x] Also on which pairings exist in the world
> Same size means: there is a pairing.
:::

::: recap
A world of sets can be countable and still contain things that are uncountable for its inhabitants.
:::
