---
title: One rule, many formulas
part: 4
blurb: Compare three drawings, and a whole family of polynomials appears.
---
Choose a crossing. Draw the knot three times: once with a *plus* crossing here, once with a *minus* crossing, and once with the crossing *cut* in the direction of travel. The rest stays the same.

::: demo kt-skein
Three drawings that differ in the yellow circle only. Their polynomials follow one rule.
:::

::: theorem The Rule of Three
For three {g:drawings} that differ only at {g:one crossing}: {a:$t^{-1}$ × plus − $t$ × minus = $(t^{1/2} - t^{-1/2})$ × cut}. Together with the value {a:1} for the {g:plain ring} this determines the whole {a:Jones polynomial}.
:::

Why is one rule enough? By changing crossings every knot becomes a plain ring (lesson 2). At each change the rule adds a drawing with one crossing *fewer*. So you get to simple cases after finitely many steps.

Alexander’s polynomial follows almost the same rule. John Conway had noticed that in 1969. When Jones published his work, many people had the same idea at once: does there exist a formula with *two* letters that contains both? Within months several groups found it. According to the initials of six of them it is called {a:HOMFLY}. Two mathematicians from Poland had found it too, but their letter arrived late, so many people write HOMFLYPT.

A flood followed. Today one knows infinitely many such formulas, one for each kind of quantum symmetry. They are called *quantum invariants*. And they form a bridge to physics: statistical mechanics, quantum fields, string theory. Nobody would have expected that from a shoelace.

::: precise
HOMFLYPT: $a P(L_+) - a^{-1}P(L_-) = z P(L_0)$. $a = t^{-1}$, $z = t^{1/2} - t^{-1/2}$ gives Jones, $a = 1$ with the same $z$ gives Alexander. Reshetikhin and Turaev (1990) construct an invariant for each representation of a quantum group.
:::

::: quiz
How do the three drawings differ?
- [x] At a single crossing
- [ ] They are three different views of the same knot
> Plus, minus and cut.

Why does the calculation come to an end?
- [ ] Because there are only 14 knots
- [x] Changing crossings leads to the plain ring, and cutting makes the drawing smaller
> At the end only plain rings remain.
:::

::: recap
A rule for three drawings determines the Jones polynomial. Similar rules give Alexander’s polynomial and many others.
:::
