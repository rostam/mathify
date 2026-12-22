---
title: The shape of symmetry
part: 4
blurb: Rotations form a curved world of their own.
---
Lay a book in front of you. Turn it a quarter around the vertical axis, then a quarter around the axis from left to right. Now start again and swap the order. The book ends up in a different position.

::: demo rotations
Two rotations, in both orders. Drag to look from another side.
:::

So rotations can be combined, and the order matters. But they can also be changed *smoothly*, a little at a time. So they are two things at once: a {a:group}, where you can combine and undo, and a {g:manifold}, where you can move about. Such a double object is called a {g:Lie group}, after the Norwegian Sophus Lie.

::: theorem Symmetries are known by their beginnings
Every small enough {g:symmetry} is reached by following {a:one steady motion} from the start. The group near its start is determined by the {a:brackets} of these motions.
:::

For rotations, "steady motion" means: choose an axis and a speed. That takes three numbers, so rotations form a 3-dimensional world.

So a complicated curved group is described by a flat space with one extra operation, the bracket from lesson 20. This flat companion is called the {a:Lie algebra}. Curved questions become questions about tables of numbers.

## The list of all of them

Around 1890 Wilhelm Killing and Élie Cartan did something that is hard to believe. They listed *all* the simple building blocks: four endless families, and exactly five exceptions. The largest exception, called $E_8$, has 248 dimensions.

## Why physicists care

Emmy Noether proved in 1918 that every smooth symmetry of the laws of nature gives a quantity that never changes. The laws are the same today and tomorrow, so energy is conserved. They are the same here and there, so momentum is conserved. And the known particles are sorted by the Lie groups that act on them.

::: precise
The Lie algebra $g$ of $G$ is the tangent space at the identity. The exponential map from $g$ to $G$ is a diffeomorphism near 0, and $exp(X)exp(Y) = exp(X + Y + [X, Y]/2 + …)$.
:::

::: quiz
How many numbers do you need to describe a rotation in space?
- [x] Three
- [ ] One
> Two for the direction of the axis and one for the angle.

What does Noether's theorem say about a law of nature that does not change over time?
- [x] Energy is conserved
- [ ] Time does not exist
> Each smooth symmetry comes with a conserved quantity.
:::

::: recap
Smooth symmetries form curved worlds in which you can multiply. Their beginnings, together with the bracket, describe them completely nearby.
:::
