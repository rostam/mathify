---
title: How knotted is a knot?
part: 2
blurb: Count how often the string must pass through itself. In 2025 that led to a surprise.
---
Suppose you may cheat: the string may pass through itself, a certain number of times. How often do you need it to undo the knot? The smallest number is called the {a:unknotting number}.

::: demo kt-unknot
Change crossings until only a plain ring remains. How few do you need?
:::

One change is enough for the trefoil and the figure-eight. The star 5₁ needs two, 7₁ needs three. To show that a number is *enough*, just do it. To show that one cannot do with *less* is hard. For some knots with ten crossings the number is still unknown.

It is not even enough to try all crossings of a good drawing! It can happen that one first has to draw the knot in a *worse* way to find the shortest route.

::: theorem Scharlemann’s Theorem (1985)
A {g:knot} that comes undone with {a:one single} crossing change is {g:prime}. So the {g:sum of two knots} always needs {a:at least two} changes.
:::

## The surprise of 2025

What about sums in general? Everyone expected that you have to undo both parts one by one, so that the numbers add up. This guess was about ninety years old.

In June 2025 Mark Brittenham and Susan Hermiller showed that it is *false*. The star 7₁ needs 3 changes, and so does its mirror image. Tied together in one string they need {a:at most 5}, not 6. The search had run for years on many computers. In 2026 they found that even the simple figure-eight knot has a partner with which it is cheaper than expected.

So knots can *help each other* come undone. Nobody has yet understood why.

::: precise
$u(7_1 # m7_1) ≤ 5 < 6$ (arXiv 2506.24088), and further examples with $4_1$ and $5_1$ (arXiv 2601.18757). Lower bounds: $|σ(K)| ≤ 2u(K)$, and $u(K) ≥ g_4(K)$. The Bernhard–Jablan conjecture, that minimal diagrams suffice step by step, is also false; $13n_{3370}$ is an explicit example (arXiv 2609.09861).
:::

::: quiz
What is hard about the unknotting number?
- [ ] To find crossings to change
- [x] To show that it cannot be done with fewer changes
> You would have to rule out all drawings of the knot.

What was discovered in 2025?
- [x] Two knots together can need fewer changes than both separately
- [ ] The star 7₁ is not a knot
> For ninety years most people had expected the opposite.
:::

::: recap
The unknotting number says how often the string must pass through itself. It is hard to find, and it does not simply add up.
:::
