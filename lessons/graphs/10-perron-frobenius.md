---
title: Who is important?
part: 2
blurb: The idea behind the first great search engine.
---
Who is the most important person in a network? The one with the most friends? Better: the one whose friends are themselves important. But that sounds circular. To know how important you are, I need to know how important your friends are, and for that I need you.

Start simply: everyone gets 1 point. Then each dot collects the points of all its neighbours. Shrink the numbers back to a handy size, and repeat.

::: demo rank
Take more and more rounds. The sizes settle down.
:::

They settle on a pattern in balance: the one with the *largest* eigenvalue.

::: theorem The Perron–Frobenius Theorem, for networks
In a {g:network in one piece}, the {a:largest eigenvalue} belongs to {a:exactly one} pattern, up to scale. In it, {a:all numbers are positive}. No other pattern has that property.
:::

So there is one fair ranking, and only one. Everyone gets a positive score.

## The search engine

In 1998 Larry Page and Sergey Brin used this idea for web pages. A page is important if important pages link to it. For links that go in one direction the theorem needs a small trick: a surfer who sometimes gets bored and jumps to a page at random. The result was called PageRank.

## How large is it?

The largest eigenvalue always lies between the average degree and the highest degree. If every dot has $d$ lines, it is exactly $d$, and the ranking is a tie. Epidemiologists use it too: roughly speaking, a disease can spread widely if its infection rate is larger than one divided by this number.

::: precise
If $A$ is the adjacency matrix of a connected graph, $λ_1$ is simple with a positive eigenvector, and $|λ_i| ≤ λ_1$ for all $i$.
:::

::: quiz
What breaks the circle in "important friends make you important"?
- [x] There is just one positive pattern in balance
- [ ] You have to ask a judge
> The theorem guarantees that the answer exists and is unique.

Every dot in a network has 4 lines. What is the largest eigenvalue?
- [x] 4
- [ ] It depends on the shape
> Give every dot the number 1. Each finds 4 around it.
:::

::: recap
The top pattern of a network is the only one with all numbers positive. It ranks the dots by importance.
:::
