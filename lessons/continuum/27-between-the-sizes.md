---
title: What lives between the sizes
part: 6
blurb: If CH is false, there is a whole landscape between the list and the line.
---
Suppose CH is false. What then stands on the rungs between the whole numbers and the line? The answer comes from natural questions about growth and smallness.

::: demo cx-outrun
However many functions are in the list, the pink one finally overtakes each of them.
:::

Take a list of growing functions. There is always one that {g:outruns them all}: at place $n$ it takes the largest value of the first $n$ functions, plus one. This is yet another diagonal. So a *countable* number of functions never has the last word. How many do you need, so that every function is outrun by one of them? Call this number {a:$d$}. It lies somewhere between {a:$ℵ_1$} and {a:$c$}. If CH holds, then both are equal, and the question is boring. If CH is false, it becomes exciting.

There are many such numbers. How many sets of length zero do you need to cover the line? How many points must a set have so that its length is not zero? Ten of them were arranged in a diagram, named after the Polish mathematician Jacek Cichoń.

::: theorem Cichoń’s Maximum (Goldstern, Kellner and Shelah, 2019)
There is a world in which {g:all the sizes in Cichoń’s diagram} that are not {a:bound to be equal} are {a:really different}. So there are {a:ten different infinities} at once, from {a:$ℵ_1$} up to {a:$c$}.
:::

But not everything is possible. For two of these sizes, called {a:$p$} and {a:$t$}, people had wondered since the 1940s whether they can be different. Maryanthe Malliaris and Saharon Shelah proved that they are {a:always equal}. That was a sensation, because by then everybody expected "not decidable" as the answer.

::: precise
$d$ is the least size of a family $D ⊆ ω^ω$ such that every $f$ is eventually dominated by some $g ∈ D$, and $b$ is the least size of an unbounded family. $ℵ_1 ≤ b ≤ d ≤ c$. Malliaris and Shelah: $p = t$ (Journal of the AMS, 2016). The 2019 paper used large cardinals; a later proof does without them.
:::

::: quiz
What does the function in the figure do?
- [x] It overtakes every function in the list sooner or later
- [ ] It is always the largest from the start
> At place $n$ it only has to beat the first $n$ functions.

What did Malliaris and Shelah prove?
- [ ] That p and t cannot be compared
- [x] That p and t are always equal
> A rare case in which the usual rules do decide.
:::

::: recap
If CH is false, there is room for many natural sizes between the list and the line. Up to ten in Cichoń’s diagram can be different.
:::
