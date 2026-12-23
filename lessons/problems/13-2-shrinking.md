---
title: Shrinking a network
part: 13
blurb: What is hidden inside.
---
If four dots are all linked to one another, you obviously need four colours. Such a group is called a **clique**. But a network can need many colours without containing any large clique. So one has to look more closely.

The trick: {g:shrink} the network. Take two linked dots and **melt them into one**. The new dot keeps all links of both. You may also throw away dots and lines.

::: demo px-shrink
Pull the slider. Five lines shrink to nothing. What remains?
:::

The network at the start is the famous {g:Petersen graph}. It does not even contain a triangle. But when the five spokes have shrunk, {a:five dots} remain that are **all linked to one another**. The clique was hidden inside.

::: theorem Wagner's Theorem (1937)
A network can be drawn {g:without crossings} exactly if you can shrink it neither to {a:five dots that are all linked} nor to {a:three houses with three wells}.
:::

The second network is an old puzzle: join three houses to water, gas and electricity without crossing pipes. It cannot be done.

So shrinking shows what a network has inside. A network without crossings never hides a clique of five.

::: precise
A minor of $G$ arises by deleting vertices and edges and contracting edges. The Hadwiger number $h(G)$ is the largest $t$ for which the complete graph $K_t$ is a minor of $G$. Equivalently, there are $t$ disjoint connected groups with an edge between any two.
:::

::: quiz
What happens when two linked dots melt together?
- [x] The new dot keeps the links of both
- [ ] All their links disappear
> That is how small networks can become closely linked.

What is hidden in the Petersen graph?
- [x] Five dots that are all linked
- [ ] A triangle that you can see at once
> It has no triangle. The clique only appears when you shrink.
:::

::: recap
By melting linked dots together you find cliques that are hidden in a network. The size of the largest one is its Hadwiger number.
:::
