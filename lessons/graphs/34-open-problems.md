---
title: What the dots still hide
part: 6
blurb: Open problems, the breakthroughs of 2026, and where to read more.
---
You started with dots and lines. Here is what nobody knows about them yet.

## Tables of plus and minus

Can you fill a square table with $+1$ and $-1$ so that any two rows agree in exactly half of the places? For sizes 1, 2, 4, 8 and 12 it works.

::: demo hadamard
Choose a size. Compare any two rows.
:::

Such a table is called a {a:Hadamard matrix}, and each one gives several very regular networks. Apart from 1 and 2, the size must be a multiple of 4. **Does it work for every multiple of 4?** That is the Hadamard conjecture. In August 2026 Levent Alpöge, Philippe Voinov and Saul Reynolds-Haertle, with the help of an AI model, announced tables for all sizes below 2000 that had still been missing. The smallest of them was 668. The general question is open.

## Still open

This list gives the state on **23 December 2026**. The edge is moving fast, so look for news before you rely on it.

- **The missing Moore graph.** Is there a network with 3250 dots, 57 lines at each, and never more than two steps between them (lesson 21)?
- **Conway's 99 dots.** Is there a network with 99 dots in which two joined dots always have exactly one common neighbour, and two others exactly two? John Conway offered 1000 dollars for the answer.
- **Can you hear almost every network?** Are nearly all networks determined by their spectrum (lesson 9)?
- **A walk past every dot.** Take a network in one piece that looks the same from every dot. Is there always a path that visits each dot exactly once? László Lovász asked in 1970.
- **The torn-up network.** Make one card for each dot, showing the network without this dot. Do the cards, unlabelled, determine the network, if it has at least three dots? This has been open since the 1940s.
- **A fast test.** Is there a truly fast method to decide whether two networks are the same (lesson 31)?
- **The ring of seven.** How much can you send without confusion if the signals form a ring of seven (lesson 24)?

## Announced in 2026, and still being read

- **Brouwer's conjecture.** Add up the largest $k$ Laplacian eigenvalues. Andries Brouwer guessed that the sum is at most the number of lines plus $k(k + 1)/2$. In June 2026 Pravesh Kothari and Stefan Tudose posted a proof.
- **Hearing with two ears.** Suppose you know the spectrum of a network *and* that of its opposite, in which exactly the missing lines are drawn. In October 2026 Ziqing Xiang posted a proof that this determines almost every network. With one ear, the question is still open.
- **Hadwiger's conjecture.** Does a network that needs $k$ colours always contain $k$ separate groups, each in one piece, that all touch each other? This much stronger form of the four colour theorem dates from 1943. A disproof was claimed by OpenAI in October 2026. The [course on topological graph theory](surface-30-beyond-maps.html) tells what is still true.

## What holds it all together

- **Turn the network into a table**, and calculate.
- **Look for patterns in balance**: they do not depend on names.
- **Numbers of times must be whole**: that is how impossible networks are ruled out.
- **The second eigenvalue** knows about bottlenecks, mixing and robustness.

::: theorem The idea of the whole course
Whatever is true of a {g:network}, whatever names its dots have, leaves traces in the {a:algebra of its table}. Often the traces are easier to find than the thing itself.
:::

## Where to read next

In rising order of difficulty:

- *Introduction to Graph Theory* by Richard Trudeau. For everyone, without any background.
- *Proofs from THE BOOK* by Martin Aigner and Günter Ziegler. It has the friendship theorem, Cayley's formula and Lovász's umbrella.
- *Thirty-three Miniatures* by Jiří Matoušek. Short, brilliant uses of algebra.
- *Spectra of Graphs* by Andries Brouwer and Willem Haemers. The reference for parts 2 and 4.
- *Algebraic Graph Theory* by Chris Godsil and Gordon Royle. The standard textbook.
- *Spectral and Algebraic Graph Theory* by Daniel Spielman. Free on the author's website, and strong on parts 3 and 5.

If you like the group side of things, go on to the [topology course](algebraic-topology.html). If you like the polynomials, try the [algebraic geometry course](algebraic-geometry.html).

::: quiz
What sizes can a Hadamard matrix have?
- [x] 1, 2 or a multiple of 4
- [ ] Any even number
> Three rows can only be balanced against each other if the size is divisible by 4.

What does the second eigenvalue tell you?
- [x] How well the network hangs together
- [ ] How many dots there are
> Bottlenecks, mixing and robustness all depend on it.
:::

::: recap
Dots and lines are the simplest thing in the world, and still full of secrets. Algebra is one of the best ways to question them.
:::
