---
title: Letting a network draw itself
part: 3
blurb: Springs, eigenvectors and Tutte’s theorem.
---
How do you draw a network well? Here is a physical idea. Nail a few dots to the wall. Make every line a rubber band, and let go. Each free dot moves to the average position of its neighbours.

::: demo tutte
Let the rubber bands pull.
:::

::: theorem Tutte’s Spring Theorem (1963)
Take a network that {g:can be drawn without crossings} and stays in one piece if you remove any two dots. Nail one {g:face} to the wall as a {g:convex polygon}. Then the {a:rubber bands} produce a drawing with {g:straight lines and no crossings}.
:::

William Tutte called his article "How to draw a graph". The calculation is easy: "each dot is the average of its neighbours" is a system of simple equations, and it has exactly one solution. The table behind it is the Laplacian.

## Without nails

What if you use no nails? Then everything shrinks to one point. But you can forbid that and ask for the calmest drawing that is spread out. The answer: use the second eigenvector as the left–right position, and the third as the up–down position. For many networks the result looks as if somebody had understood them. A ring becomes a circle, and a grid becomes a square.

The software that draws social networks or subway plans works with mixtures of these two ideas.

::: precise
For a 3-connected planar graph with an outer face fixed as a strictly convex polygon, the solution of $x_v =$ average of $x_u$ over neighbours $u$ is a planar straight-line embedding with convex faces.
:::

::: quiz
Where does a free dot come to rest?
- [x] At the average position of its neighbours
- [ ] In the middle of the picture
> That is where the pulls of all its rubber bands cancel.

What happens if no dot is nailed down?
- [ ] The drawing becomes perfect
- [x] Everything collapses into one point
> Rubber bands without a hold shrink completely.
:::

::: recap
Rubber bands or eigenvectors can place the dots for you. For the right networks Tutte's method guarantees that no lines cross.
:::
