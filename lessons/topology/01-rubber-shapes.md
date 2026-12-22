---
title: Shapes made of rubber
part: 1
blurb: What it means for two shapes to be “the same” in topology.
---
Imagine that every shape is made of perfect rubber. You may stretch it, bend it and squash it as much as you like. Two things are forbidden: **tearing**, and **gluing** together points that were apart.

In this world a circle and a square are the {g:same shape}, because you can push one into the other. The study of what survives such treatment is called **topology**.

::: demo letters
Choose two letters. Think of them as thin rubber lines.
:::

## The coffee mug and the doughnut

There is an old joke that a topologist cannot tell a coffee mug from a doughnut. Take a clay mug and slowly fill in the cup until only a lump with a handle is left. Then smooth the lump into the ring. No tearing and no gluing. The hole in the handle became the hole of the doughnut.

A ball is different. It has no hole, and rubber moves can never make one.

## The great difficulty

To show that two shapes are the *same*, you only have to show the stretching. But how would you prove that two shapes are *different*? You would have to rule out every possible stretching, and there are infinitely many.

Here is the way out, and it is the plan of the whole course. Find something you can {a:compute} that no stretching can change. If the answers differ, the shapes differ. Such a thing is called an {a:invariant}.

::: theorem The invariant principle
If stretching never changes a {a:quantity}, and two {g:shapes} have different values of it, then {g:neither can be stretched into the other}.
:::

For the letters, a good invariant is this: remove one point and count how many pieces are left. From T you can get three pieces. From O you always get one.

::: precise
A *homeomorphism* is a continuous bijection with continuous inverse. Topology studies properties preserved by homeomorphisms. Algebraic topology assigns numbers, groups and rings to spaces so that homeomorphic spaces get isomorphic answers.
:::

::: quiz
Which letter can be stretched into O?
- [x] D
- [ ] C
- [ ] P
> D is a single closed loop. C has two ends, and P has a tail.

Two shapes have the same value of some invariant. What do you know?
- [ ] They are the same shape
- [x] Nothing for certain
> Different values prove a difference. Equal values only mean that this test did not find one.
:::

::: recap
Topology ignores size and bending. To tell shapes apart, compute something that stretching cannot change.
:::
