---
title: A list of all surfaces
part: 3
blurb: Handles and crosscaps are all there is.
---
What surfaces are there besides the ball and the ring? Surprisingly, there is a complete list. All of them can be sewn together from a {g:polygon} by joining its edges in pairs.

::: demo tg-sew
Edges with the same letter are sewn together, in the direction of the arrows.
:::

There are two ways of making a ball more complicated:

- Attach a {g:handle}, like on a cup. That gives the torus, then the double torus, and so on.
- Attach a {g:crosscap}. For this you cut a round hole and sew each point of its edge to the *opposite* one. That cannot be done in our space without the surface passing through itself. But as a thought it is simple.

Surfaces with a crosscap have a strange property: if you walk along the right path, you come back as your own mirror image. They have no two sides. The best-known examples are the {g:projective plane} with one crosscap and the {g:Klein bottle} with two.

::: theorem The Classification of Surfaces
Every {g:closed surface} is a {g:ball} with {a:$g$ handles} or a {g:ball} with {a:$k$ crosscaps}. No others exist.
:::

And if there are both? Then a handle can be exchanged for two crosscaps, as long as there is at least one crosscap already. So mixed cases are nothing new.

The number of handles is called the {a:genus}. A complete account of the surfaces is in the [topology course](algebraic-topology.html). Here we only need the list.

::: precise
Orientable: $S_g$ with Euler characteristic $2 - 2g$. Non-orientable: $N_k$ with Euler characteristic $2 - k$, $k ≥ 1$. Adding a crosscap to $S_g$ gives $N_{2g+1}$ (Dyck, 1888).
:::

::: quiz
What happens on a surface with a crosscap?
- [x] You can come back as your own mirror image
- [ ] You fall through the hole
> There left and right cannot be distinguished everywhere.

Which surface has one handle?
- [ ] The Klein bottle
- [x] The torus
> A cup with one handle is also a torus, to a topologist.
:::

::: recap
Every closed surface is a ball with handles or a ball with crosscaps. The number of handles is its genus.
:::
