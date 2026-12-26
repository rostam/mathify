---
title: Networks that are almost trees
part: 5
blurb: Tree-width, and the kit for all networks without a given minor.
---
Many tasks are easy on a {g:tree}, that is a network without round trips. You start at the leaves and work inwards. On general networks the same tasks are often hopeless. In between lie networks that are *almost* trees.

::: demo tg-sweep
A row of guards sweeps across the network. How many are needed so that nobody can slip past?
:::

Imagine guards on dots who move forward step by step, so that nobody can slip from the cleared part back again. The fewest guards you need, minus one, is called the {a:tree-width}, if they may split up at branches. A tree has {a:1}. A grid with 5 rows has {a:5}. If the tree-width is small, many hard problems can be solved quickly: you only ever need to remember what is happening where the guards are standing.

::: theorem The Structure Theorem (Robertson and Seymour)
Every {g:network without a given minor} is {g:glued together like a tree} from pieces that can {a:almost} be drawn on a {g:surface with few holes}.
:::

This is Wagner’s kit in full generality, and the heart of the long proof. "Almost" means: a limited number of dots may be joined to anything, and at a few places a narrow tangle is allowed.

It is remarkable. We only forbade a pattern. Nobody spoke of surfaces. And yet surfaces appear *by themselves*. Topology is not a costume that one puts on networks. It is inside them.

::: precise
$tw(G) + 1$ is the smallest possible size of the largest bag of a tree decomposition. The $k × k$ grid has tree-width $k$, and large tree-width forces a large grid minor. Courcelle: every property expressible in monadic second-order logic can be decided in linear time on graphs of bounded tree-width.
:::

::: quiz
What is the tree-width of a tree?
- [x] 1
- [ ] 0
> Two guards are enough, and one is subtracted.

What is surprising about the structure theorem?
- [ ] That there are trees
- [x] Surfaces appear although only a pattern was forbidden
> They come out of the networks by themselves.
:::

::: recap
Whoever forbids a minor gets networks that are glued like trees from pieces on surfaces. This is the core of the great proof.
:::
