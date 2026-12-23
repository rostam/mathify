---
title: The symmetries of a network
part: 1
blurb: Shuffling the dots so that nothing changes.
---
Turn a hexagon by one step, and every line lands on a line. That is a {a:symmetry}: a shuffle of the dots after which all connections are the same as before.

::: demo symmetry
Step through the symmetries. The numbers move, but the network stays.
:::

If you do one symmetry after another, you get a third, and each can be undone. So they form a {a:group}, one of the basic structures of algebra.

## Networks with a boring life

Pick a large network at random. How many symmetries does it have? In 1963 Paul Erdős and Alfréd Rényi showed that almost always there is just one: the shuffle that moves nothing. Symmetric networks are rare gems. That is why they are so useful for building things.

## Every group can appear

You might think that networks can only have certain kinds of symmetry, such as turns and reflections.

::: theorem Frucht’s Theorem (1939)
For {a:every finite group} there is a {g:network} whose {a:symmetries form exactly that group}.
:::

So networks are flexible enough to show any finite symmetry at all. Roberto Frucht found out later that you can even demand that every dot has exactly three lines.

::: precise
An automorphism of $G$ is a permutation of its vertices preserving adjacency, that is a permutation matrix $P$ with $PA = AP$. They form the group $Aut(G)$.
:::

::: quiz
How many symmetries does a triangle have, as a network?
- [ ] 3
- [x] 6
> Three turns, one of which does nothing, and three reflections. All shuffles of three dots are allowed.

What is typical for a large random network?
- [x] It has no symmetry apart from doing nothing
- [ ] It has very many symmetries
> Symmetry has to be built in. It does not happen by chance.
:::

::: recap
The shuffles that leave all connections alone form a group. Any finite group can be obtained in this way.
:::
