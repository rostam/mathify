---
title: Sparse but strong
part: 5
blurb: Few lines, no weak spots: the networks everyone wants.
---
You want to connect a million computers. Joining all of them to each other would need 500 billion cables. A ring needs only a million, but a message would take half a million steps, and two broken cables split it. Is there something in between that is both cheap and robust?

::: demo expand
Start at one dot. How many can you reach?
:::

An {g:expander} is a network with *few lines* but *no bottleneck*. Whatever group of dots you choose, up to half of them, many lines lead out of it.

By lesson 17 we can say it with the spectrum: the gap between the largest eigenvalue and the others is wide, and it stays wide however large the network is.

::: theorem Random networks are excellent
Take a very large network at random, with {g:three or more lines at every dot}. It is {a:almost always} an {g:expander}.
:::

Mark Pinsker proved this in 1973. The irony: nearly all networks are good, but it is hard to point at one and *prove* that it is.

## Like chance, but built

::: theorem The Expander Mixing Lemma
In an expander, the number of lines between any {g:two groups of dots} is {a:nearly what you would expect by chance}. The smaller the {a:second eigenvalue}, the smaller the error.
:::

So an expander behaves like a random network although nothing about it is random. Computer scientists use that to save random numbers, to build codes, and to make connections that survive failures. In 2004 Omer Reingold used expanders to show that a computer with almost no memory can still find its way out of any maze.

::: precise
For a $d$-regular graph with $|λ_i| ≤ λ$ for $i ≥ 2$, $|e(S, T) - d|S||T|/n| ≤ λ√(|S||T|)$, where $e(S, T)$ counts edges from $S$ to $T$.
:::

::: quiz
What makes an expander special?
- [ ] It has as many lines as possible
- [x] It has few lines, yet every group is well connected to the rest
> Cheap and robust at the same time.

How do you recognize an expander from its spectrum?
- [x] By a wide gap below the largest eigenvalue
- [ ] By having very many eigenvalues
> A wide gap means that there is no bottleneck.
:::

::: recap
Expanders are sparse networks without weak spots. The gap in their spectrum guarantees it.
:::
