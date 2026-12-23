---
title: A quantum particle takes a walk
part: 6
blurb: When a network passes on a state perfectly.
---
The wanderer of lesson 16 is always at one dot, and we just do not know which. A quantum particle is different. It can be in a *mixture* of places, and the parts can strengthen or cancel each other, like waves on water.

How it moves is decided by the adjacency matrix alone.

::: demo quantum
Start at the left dot. Let time run and watch the chance of finding the particle.
:::

It does not settle down as the wanderer does. It sloshes back and forth forever.

## Perfect transfer

Suppose you want to carry a quantum state from one end of a chip to the other. Could the particle arrive at the far end with a chance of exactly 100 percent, without anyone steering it?

::: theorem Perfect State Transfer
On a {g:path with equal lines} this happens only for {a:two or three dots}. On a {g:cube of any dimension} it {a:always works}, from each corner to the opposite one, and always after {a:the same time}.
:::

Why? The notes must fit together. After a certain time all the waves have to meet again in step at the other end. For the cube the eigenvalues are whole numbers with equal gaps, so they do. For a longer path the ratios are irrational, and the waves are never all in step again.

If you may choose the strength of each line, a path of any length works too. Such chains have been built and tested in laboratories.

## Faster than chance

Quantum walks can also search. On suitable networks they find a marked dot in about the *square root* of the number of steps that a wanderer would need.

::: precise
The state at time $t$ is $U(t) = exp(-itA)$ applied to the start. Perfect transfer from $a$ to $b$ at time $t$ means $|U(t)_{ab}| = 1$. For the $n$-cube $U(π/2)$ is, up to a phase, the map to the opposite vertex.
:::

::: quiz
What decides how the quantum particle moves?
- [x] The eigenvalues and patterns of the network
- [ ] Coins that are tossed at each step
> Between measurements nothing is random. The waves follow fixed rules.

Why does perfect transfer fail on a path with four equal dots?
- [x] The notes never get fully in step
- [ ] The path is too long for the particle
> The ratios of its eigenvalues are irrational.
:::

::: recap
A quantum particle moves through a network like a wave. Whether it can arrive perfectly is decided by the eigenvalues.
:::
