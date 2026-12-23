---
title: One candle in a room of mirrors
part: 5
blurb: An old puzzle that gave way to the wand.
---
A room has walls made of mirrors. You light a candle. Is every corner of the room lit, perhaps after many reflections? The question goes back to the 1950s and is credited to Ernst Straus.

::: demo light
Move the candle, and allow more reflections.
:::

If the walls may be *curved*, the answer can be no: Lionel and Roger Penrose drew such a room in 1958, with whole areas that stay dark. For rooms with straight walls, George Tokarsky found an example in 1995, with 26 sides. There, a candle at a certain place leaves *one single point* dark.

Can there be worse rooms with straight walls? Whole dark areas, or infinitely many dark points?

::: theorem Everything is illuminated (Lelièvre, Monteil and Weiss, 2016)
In a {g:room with straight mirror walls} whose {g:angles are fractions of a half circle}, a {g:candle} leaves {a:at most finitely many points} dark, wherever it stands.
:::

## How the wand helps

Light behaves like a billiard ball. So unfold the room: it becomes a flat surface, and rays become straight lines. Consider a surface with two marked points, the candle and the dark point. Being dark for each other does not change if you stretch and shear. So the dark pairs form a trace. By the magic wand theorem this is a tidy set. A tidy set of dark pairs that contains more than single points would have to be so large that one could find a contradiction.

An easy question about candles, and no one knows a proof that avoids the deep theorem.

::: precise
For every translation surface $M$ and $x$ in $M$, the set of points not illuminated by $x$ is finite. For rational polygons it follows by unfolding. For angles that are not rational multiples of $π$, the method does not apply.
:::

::: quiz
How much can stay dark in a room with straight walls and fraction angles?
- [x] At most finitely many points
- [ ] Half the room
> Tokarsky's room shows that single points can stay dark.

What do light and billiards have in common?
- [x] Both go straight and are reflected in the same way
- [ ] Both slow down
> So the same flat surfaces describe them.
:::

::: recap
In a room of straight mirrors with fraction angles, at most a few single points stay dark. The proof needs the magic wand.
:::
