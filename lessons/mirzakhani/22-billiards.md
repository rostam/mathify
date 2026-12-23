---
title: Billiards and paper surfaces
part: 5
blurb: How a ball on a table leads to surfaces with holes.
---
A billiard ball without friction rolls straight on, bounces off the cushion, rolls on, forever. Will it return to its start? Will it get everywhere? These sound like easy questions. For most tables they are extremely hard.

There is a trick that is as simple as it is brilliant. When the ball hits a cushion, do not reflect the *ball*. Reflect the *table*, and let the ball go straight on.

::: demo unfold
Change the direction. On the left the ball bounces, on the right it goes straight.
:::

::: theorem Unfolding a table
If all {g:angles of a table} are {a:fractions of a half circle}, then {a:finitely many mirror images} of it can be glued to form a {g:closed flat surface}. On it the ball runs {g:straight ahead} forever.
:::

For the rectangle, four copies make a torus. For other tables you get flat surfaces with more holes, called {g:translation surfaces}. You can cut them out of paper: take polygons, and glue sides that are parallel and equally long.

## Where is the curvature?

A pretzel cannot be flat everywhere. At a few points, too many corners meet: 720 degrees instead of 360, for example. The surface is flat except at these {g:cone points}.

So each table with fraction angles is a {g:point in a space of flat surfaces}. And this space can be explored as a whole. That is the scene for her last great theorem.

::: precise
A translation surface is a pair $(X, ω)$ of a Riemann surface and a nonzero holomorphic 1-form. A zero of order $k$ is a cone point of angle $2π(k + 1)$. The unfolding is due to Fox and Kershner, and to Katok and Zemlyakov.
:::

::: quiz
What do you do at a cushion when you unfold a table?
- [x] Reflect the table and let the ball go straight on
- [ ] Stop the ball
> A broken path becomes a straight line.

What kind of surface does a rectangle give?
- [x] A torus
- [ ] A ball
> Four mirror images form a larger rectangle whose opposite sides belong together.
:::

::: recap
Unfolded, billiards is a straight line on a flat surface with holes. So a table becomes a point in a space of shapes.
:::
