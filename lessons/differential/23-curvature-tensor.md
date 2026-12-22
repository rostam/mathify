---
title: Curvature in every direction
part: 4
blurb: From one number to many, and which averages matter.
---
On a surface one number per point was enough. In three dimensions and more, there are many flat slices through each point, and each of them can be curved in its own way. So curvature becomes a whole table of numbers, the {a:curvature tensor}.

There is a good way to feel it. Two friends start side by side, a metre apart, and both walk straight ahead in the same direction.

::: demo spread
Change the curvature and watch the two paths.
:::

- In a flat world they stay one metre apart.
- With {a:positive curvature} they come together, like two people walking north from the equator.
- With {a:negative curvature} they drift apart, faster and faster.

This is the meaning of curvature in any dimension: it tells how neighbouring straight lines approach or part.

::: theorem Flat means flat
If the {a:curvature tensor is zero} everywhere, every small piece of the {g:world} is {g:exactly like ordinary flat space}.
:::

## Three levels of detail

- **Sectional curvature**: one number for each flat slice. It has all the information.
- **Ricci curvature**: one number for each direction, an average over all slices that contain it. It tells how a *small ball of friends* changes its volume when they all walk that way.
- **Scalar curvature**: one number for each point, the average of everything. It compares the volume of small balls with those in flat space.

Each step forgets something. In dimension 2 all three say the same. In dimension 3, Ricci still knows everything. From dimension 4 on it does not, and that leaves space for gravitational waves.

::: precise
$R(X, Y)Z = ∇_X∇_YZ - ∇_Y∇_XZ - ∇_{[X,Y]}Z$. Along a geodesic $γ$ the separation $J$ of nearby geodesics obeys the Jacobi equation $J″ + R(J, γ′)γ′ = 0$.
:::

::: quiz
Two friends walk straight ahead side by side, and their paths move together. What is the curvature?
- [x] Positive
- [ ] Negative
> On a globe, two paths north meet at the pole.

What does Ricci curvature measure?
- [ ] How long the shortest path is
- [x] An average over the slices containing a direction
> It controls volumes, and it is what enters Einstein's equation.
:::

::: recap
Curvature tells whether neighbouring straight paths meet or part. Ricci and scalar curvature are its useful averages.
:::
