---
title: Hadwiger's guess
part: 13
blurb: Colours need a hidden clique.
---
In 1943 the Swiss mathematician Hugo Hadwiger put both ideas together. Perhaps there is only **one reason** why a network needs many colours: somewhere inside it hides {g:a clique of that size}.

::: demo px-inside
Choose a network. Compare the number of colours with the hidden clique.
:::

In each of these examples the hidden clique is at least as large as the number of colours. Groups of the same colour are melted together, and any two groups are linked.

::: theorem Hadwiger's conjecture (1943)
If a {g:network} needs {a:$k$ colours}, then it can be shrunk to {a:$k$ dots that are all linked}.
:::

For $k = 5$ this contains the Four Colour Theorem. After all, a map never hides a clique of five, so it would not need five colours. Hadwiger's guess thus **explains** why there are four, and it speaks about all networks, not only about maps.

In 1993 Neil Robertson, Paul Seymour and Robin Thomas proved the case $k = 6$, again with the help of the Four Colour Theorem. For larger $k$ it was open. Paul Erdős and two colleagues called it one of the deepest unsolved questions about networks.

::: precise
The conjecture says $h(G) ≥ χ(G)$ for every finite graph. It is easy for $χ ≤ 3$, due to Hadwiger and Dirac for 4, equivalent to the Four Colour Theorem for 5 (Wagner 1937) and a theorem of Robertson, Seymour and Thomas for 6.
:::

::: quiz
What does Hadwiger's conjecture say?
- [x] Many colours are only needed if a large clique is hidden inside
- [ ] Every network can be coloured with four colours
> Four colours are only enough for networks without crossings.

How does it contain the Four Colour Theorem?
- [x] Maps never hide a clique of five
- [ ] Maps have only four countries
> So, if the conjecture held, they would not need five colours.
:::

::: recap
Hadwiger guessed that a network needs $k$ colours only if a clique of $k$ dots is hidden in it. That is proved up to $k = 6$.
:::
