---
title: Two networks, one sound
part: 2
blurb: The spectrum knows a lot, but not everything.
---
If the spectrum knew the whole network, we could solve the matching problem of lesson 1 in no time: compare two short lists. That would be wonderful. But is it true?

::: demo twins
Two different networks and their notes.
:::

::: theorem Cospectral Networks
There are {g:different networks} with {a:exactly the same spectrum}. The smallest pair has only {a:five dots}.
:::

One is a star with four arms. The other is a square together with a lonely dot. Both have the notes $-2, 0, 0, 0, 2$.

So the spectrum cannot even tell whether a network is in one piece.

## How bad is it?

For trees it is as bad as it can be. In 1973 Allen Schwenk proved that almost every large tree has a twin with the same spectrum.

For networks in general the evidence points the other way. Among all networks with 12 dots, about 19 in 100 have a twin. With 11 dots it is about 21 in 100, and so the share seems to have started falling. Willem Haemers and others suspect that *almost every* large network is determined by its spectrum. Nobody has been able to prove it (lesson 34).

There is an echo of a famous question here: can you hear the shape of a drum? It is told in the [differential geometry course](differential-28-spectrum.html).

::: precise
Non-isomorphic graphs with the same characteristic polynomial are called cospectral. Schwenk: the proportion of trees on $n$ vertices determined by their spectrum tends to 0.
:::

::: quiz
Two networks have different spectra. What follows?
- [x] They are different
- [ ] Nothing
> The same network always has the same spectrum.

Two networks have the same spectrum. What follows?
- [ ] They are the same
- [x] They may be the same, but need not be
> The star and the square with a lonely dot are a warning.
:::

::: recap
Different spectra prove that networks differ. Equal spectra prove nothing for certain, though they are a strong hint.
:::
