---
title: A world inside a disc
part: 5
blurb: Where the edge is infinitely far away.
---
In how many ways can a disc be mapped onto itself without changing any angle? You can turn it. But you can also *push* it, so that the middle moves to somewhere else, and everything still fits in.

::: demo ca-disc
Pull the dot. The tiles glide along, and none is ever pushed out.
:::

At the edge the tiles look tiny. But each can be moved to the middle, and then it is as large as the others. So there is a way of measuring in which *all* tiles are the same size. In this measure the edge is {g:infinitely far away}. Whoever lives in the disc never reaches it.

::: theorem Schwarz and Pick
Every {a:holomorphic map} of the {g:disc into itself} brings points {a:closer together, or keeps their distance}, measured from inside. It never moves them apart.
:::

So holomorphic functions know a geometry of their own. It is not the one from school. Here the angles of a triangle add up to *less* than 180°, and through a point outside a line there are many lines that never meet it. It is the *hyperbolic* plane, which János Bolyai and Nikolai Lobachevsky had found around 1830 and which many held to be a fancy.

Henri Poincaré told how it occurred to him that his functions and this geometry belong together. It was in 1880, as he was putting his foot on the step of a bus.

## Why it is so rigid

The simplest case is the lemma of Schwarz. If the middle stays in place, no point moves outwards. The proof is one line: divide the function by $z$. What comes out is still holomorphic, and by the maximum principle it is at most 1 in size.

In this geometry live most surfaces with holes, and it is the stage of the course on [Maryam Mirzakhani](mirzakhani.html). Artists know it too: M. C. Escher filled such discs with fish and with angels and devils.

::: precise
The automorphisms of $𝔻$ are $e^{iθ}(z - a)/(1 - āz)$ with $|a| < 1$. They are the orientation-preserving isometries of the metric $2|dz|/(1 - |z|^2)$ of curvature −1. For holomorphic $f: 𝔻 → 𝔻$, $|f'(z)|/(1 - |f(z)|^2) ≤ 1/(1 - |z|^2)$.
:::

::: quiz
Why does nobody in the disc reach the edge?
- [ ] There is a wall
- [x] Measured from inside it is infinitely far away
> The closer you get, the smaller your steps look from outside.

What do holomorphic maps of the disc into itself do with distances?
- [x] They never make them larger
- [ ] They always double them
> It is Schwarz’s lemma, in the words of Georg Pick.
:::

::: recap
The disc has a geometry of its own in which the edge is infinitely far away. Holomorphic maps never move points apart in it.
:::
