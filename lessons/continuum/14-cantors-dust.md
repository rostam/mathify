---
title: Looking for something in between
part: 3
blurb: Cantor’s dust, and why every set that you can draw obeys the hypothesis.
---
How would you look for a size in between? Take the line and remove points until it is smaller. But not so many that only a list is left.

::: demo cx-cantor
Remove the middle third of every piece, again and again.
:::

This looks promising. After each step, the total length is only two thirds of what it was. In the end the {g:Cantor set} remains, a fine dust of length zero. Surely it has fewer points?

No. In each step a point must be in the left or in the right piece. So each point of the dust is an endless row of decisions: left, right, right, left, …. And there are {a:$2^{ℵ_0}$} of those, just as many as points of the whole line!

Cantor and his followers proved that this is no accident. A {g:closed} set, that is one which contains all its limit points, is either a list or contains a copy of the dust. In 1916 Pavel Alexandrov and Felix Hausdorff proved the same for all sets that you can build from intervals in countably many steps.

::: theorem The Perfect Set Theorem
Every set of points that is {g:built from intervals} in {g:countably many steps} is either {a:countable} or has {a:exactly as many points as the line}.
:::

So no set that you can *draw* or *build* in the usual way is a counterexample to CH. That is a strong sign that Cantor was right. Or else it is a sign that a counterexample cannot be described in this way.

::: precise
Closed sets: Cantor–Bendixson (1883). Borel sets: Alexandrov and Hausdorff (1916). Analytic sets: Suslin (1917). Whether it holds for all projective sets is not decided by ZFC, but it follows from sufficiently large cardinals.
:::

::: quiz
What is the total length of the Cantor set?
- [x] Zero
- [ ] One third
> The length is multiplied by two thirds infinitely often.

And how many points does it have?
- [ ] Countably many
- [x] As many as the whole line
> Each point is an endless row of decisions between left and right.
:::

::: recap
Every set of points that can be built in the usual way obeys the hypothesis. A counterexample would have to be very strange.
:::
