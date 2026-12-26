---
title: The two culprits
part: 1
blurb: Behind every network that cannot be drawn on paper hides one of just two.
---
$K_5$ and $K_{3,3}$ are not planar. Anything that contains one of them is not planar either. But surely there are countless other reasons why a network cannot be drawn?

No. There are *only* these two.

::: demo tg-hidden
This network has only 15 lines and looks harmless. Let the culprit appear.
:::

The network in the figure is called the Petersen network. By the line limit it would be allowed. Yet it hides three houses and three wells. Some pipes run through additional dots. That does no harm: a dot in the middle of a pipe changes nothing about crossing.

::: theorem Kuratowski’s Theorem (1930)
A {g:network} is {a:not planar} exactly if it contains {g:$K_5$} or {g:$K_{3,3}$}, where the lines may run through {g:additional dots}.
:::

What makes this so valuable? If someone gives you a network, there are now two short proofs. If it is planar, show a drawing. If it is not, show the culprit. In both cases anyone can check it. For most questions about networks nothing like that is known.

Kazimierz Kuratowski came from Warsaw. Others found the theorem at about the same time: Orrin Frink and Paul Smith in America, and Lev Pontryagin in Moscow.

## Why only two?

The idea: take a smallest network that is not planar. Remove a line. The rest can be drawn. The line cannot be put back, so something is in the way: a loop, with pieces hanging inside and outside it. If you list all the ways in which such pieces can block each other, only $K_5$ and $K_{3,3}$ remain.

::: precise
A graph is planar if and only if it contains no subdivision of $K_5$ or $K_{3,3}$. The Petersen graph has 10 vertices and 15 edges and contains a subdivision of $K_{3,3}$, but, having maximum degree 3, none of $K_5$.
:::

::: quiz
What may lie on the pipes of a hidden culprit?
- [x] Additional dots
- [ ] Nothing
> A dot in the middle of a line changes nothing about crossings.

How can you convince someone that a network is not planar?
- [ ] By trying for a long time
- [x] By showing the culprit in it
> Kuratowski guarantees that there always is one.
:::

::: recap
A network is planar unless $K_5$ or $K_{3,3}$ hides in it. No third reason exists.
:::
