---
title: The seven bridges
part: 1
blurb: Euler’s 1736 puzzle, where the subject began.
---
The city of Königsberg had seven bridges joining four pieces of land. People wondered whether you could take a walk that crosses each bridge exactly once.

::: demo bridges
Try it. Choose bridges one after another.
:::

Nobody managed. In 1736 Leonhard Euler explained why, and in doing so he took the first step into topology. He noticed that the length of the bridges, the shape of the islands and the route on land do not matter at all. Only one thing counts: {g:what is connected to what}.

## Euler's idea

Stand on some piece of land in the middle of your walk. Each visit uses two bridges: one to arrive, one to leave. So the bridges there get used up in {a:pairs}.

A piece of land with an odd number of bridges cannot be used up in pairs. One bridge is left over, so the walk must *start* or *end* there. A walk has only one start and one end.

::: theorem Euler’s Bridge Theorem
In a connected {g:network}, a walk that uses every line exactly once exists precisely when the number of places with an {a:odd number of lines} is {a:0 or 2}.
:::

In Königsberg, all four pieces of land have an odd number of bridges: 3, 3, 3 and 5. Four is too many. The walk is impossible, and no amount of cleverness will help. Add one bridge between the two banks and only two odd places are left. Then it works.

## What is new here

Euler did not try all the routes. He found a number, showed that every walk must respect it, and checked it against the city. That is an {a:invariant} at work.

::: precise
A connected finite graph has an Eulerian path exactly when at most two vertices have odd degree. If none has, the path can be chosen closed.
:::

::: quiz
A network has six places with an odd number of lines. Is the walk possible?
- [ ] Yes
- [x] No
> At most two odd places are allowed: the start and the end.

Which of these matters for the puzzle?
- [x] Which places each bridge joins
- [ ] How long each bridge is
> You could stretch the whole map and the answer would stay the same.
:::

::: recap
Euler threw away distance and kept only connection. A simple count then settled the question for good.
:::
