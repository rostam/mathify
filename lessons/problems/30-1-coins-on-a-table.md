---
title: Coins on a table
part: 30
blurb: How to lay them most densely.
---
Lay equal coins on a table as {a:densely} as possible. You can place them in {g:a grid of squares}, or shift every second row by half a coin so that the rows move together. Then the centres form {g:a grid of triangles}.

::: demo px-coins
Move the rows. How much of the table is covered?
:::

In the square grid {a:78.5 percent} is covered, in the triangular grid {a:90.7 percent}. You can feel it: each coin is touched by six others. A seventh does not fit.

::: theorem Thue and Fejes Tóth (1890 and 1940)
No arrangement of {g:equal discs} in the plane is denser than {a:the triangular grid}, not even an irregular one.
:::

The last few words are the difficult ones. It is easy to compare grids with each other. But one must also rule out every conceivable disorder. Axel Thue gave a first proof in 1890, and the first that satisfied everybody came from László Fejes Tóth fifty years later.

In this course we ask for more: is the triangular grid the best not only for coins but for **everything that repels each other**?

::: precise
The density of the triangular lattice packing is $π/√12 = 0.9069…$, that of the square lattice is $π/4 = 0.7854…$. One proof divides the plane into the regions nearest to each centre and shows that each has at least the area of a regular hexagon.
:::

::: quiz
How many coins can touch one coin?
- [x] 6
- [ ] 4
> In the triangular grid that is so for every coin.

What is the difficult part of the theorem?
- [x] Ruling out irregular arrangements as well
- [ ] Calculating the 90.7 percent
> That calculation takes only one line.
:::

::: recap
Equal coins lie most densely in a triangular grid. They then cover 90.7 percent of the table.
:::
