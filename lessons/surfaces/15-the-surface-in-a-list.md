---
title: A surface hidden in a list
part: 3
blurb: Forget the surface. The order around each dot is enough.
---
How do you explain a drawing on a double torus to a computer? It turns out that you do not need the surface at all. It is enough to say for each dot in which *order* the lines leave it, counterclockwise.

::: demo tg-rotation
Tap a dot to change the order of its lines. The bands along the lines show the regions.
:::

From the orders you can find the regions. The rule: walk along a line to its end. There, take the *next* line in the order. Continue until you are back at the start. You have gone once around a region. Do this until every line has been walked in both directions.

Now count dots − lines + regions, and you know the number of handles. Glue a disc into each round trip, and the surface stands before you.

::: theorem The Rotation Theorem (Heffter 1891, Edmonds 1960)
To every choice of an {g:order of the lines at each dot} belongs {a:exactly one} drawing on a {g:surface with handles} in which all regions are discs.
:::

So the question "on which surface can I draw this?" has become a finite puzzle. $K_4$ has only {a:16} choices of order, $K_7$ already has {a:120 to the power of 7}, or about 360 trillion.

The best choice has the *most* regions, since then the fewest handles are needed. Trying them all is hopeless for large networks. And in 1989 Carsten Thomassen proved that finding the smallest number of handles is one of the hard problems for which nobody knows a fast method, and most experts believe there is none.

::: precise
A rotation system assigns to each vertex a cyclic permutation of its incident edge ends. A connected graph has $Π(deg v - 1)!$ of them, corresponding to its oriented 2-cell embeddings. Computing the minimum genus is NP-hard; for each *fixed* surface, embeddability can be tested in linear time (Mohar, 1999).
:::

::: quiz
What do you have to tell a computer so that it knows the drawing?
- [x] The order of the lines at each dot
- [ ] The shape of the surface
> The surface follows from the orders.

When does a drawing need few handles?
- [ ] When it has few regions
- [x] When it has many regions
> Dots and lines are fixed. More regions mean a larger sum, and so fewer handles.
:::

::: recap
A drawing on a surface is nothing but an order of the lines at each dot. The regions and the number of handles follow from it.
:::
