---
title: The trouble with almost
part: 5
blurb: One wrong rule in a hundred changes everything.
---
Suppose that somebody has made mistakes. In a large network 99 of 100 rules fit together, and one in a hundred is wrong. You do not know which. Can you find colours that keep *most* rules?

The simple method now breaks down. You start somewhere and follow the rules. Sooner or later you pass over a wrong one, and from then on everything is off.

::: demo px-almost
Follow the rules from a starting point. Then add wrong rules and try again.
:::

In a small picture you can still repair the damage. In a large network nobody knew how. In 2002 **Subhash Khot** dared to say: perhaps it really cannot be done.

::: theorem The Unique Games Conjecture (Khot, 2002)
With enough colours it is {a:as hard as the hardest puzzles} to tell apart two kinds of {g:unique games}: those in which 99 per cent of the rules can be kept, and those in which not even 1 per cent can.
:::

Read that once more. We are not even asking for the best solution. We only want to tell the *almost perfect* from the *nearly hopeless*. And even that, Khot said, is too hard for every fast method.

Experts were divided. In a talk in 2012 it was said that about half believed it and half did not.

::: precise
For all $ε, δ > 0$ there is a $k$ such that it is NP-hard to decide whether a unique game with $k$ labels has value at least $1 - ε$ or at most $δ$.
:::

::: quiz
Why does the simple method fail?
- [x] One wrong rule spoils everything after it
- [ ] There are too many colours
> And you cannot see which rule is wrong.

What does the conjecture say is hard?
- [x] Telling almost perfect games from nearly hopeless ones
- [ ] Solving perfect games
> Perfect games are easy. That is what makes it so surprising.
:::

::: recap
If a few rules are wrong, following them fails. The conjecture says that even telling very good from very bad games is hard.
:::
