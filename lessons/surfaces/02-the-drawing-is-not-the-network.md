---
title: The drawing is not the network
part: 1
blurb: A terrible tangle can be a planar network in disguise.
---
Look at a tangle of lines. Is there a drawing without crossings hidden in it? You cannot tell at first sight.

::: demo tg-untangle
This tangle can be undone. Drag the dots until all crossings are gone.
:::

So a crossing proves nothing. It only shows that *this* drawing is bad. To show that a network is planar, one good drawing is enough. To show that it is *not* planar, you would have to exclude all drawings, and there are infinitely many. For that we need an idea, and it will come in the next lesson.

A drawing without crossings cuts the paper into {g:regions}. The endless region outside counts as well. And the outside is nothing special: draw the network on a {g:ball}, then every region looks the same. Punch a tiny hole into any region and stretch the ball flat, and this region becomes the outside.

::: theorem Paper and ball
A {g:network} can be drawn on {g:paper} without crossings exactly if it can be drawn on a {g:ball} without crossings. {a:Any region} can be chosen as the outside.
:::

How quickly can one decide whether a network is planar? In 1974 John Hopcroft and Robert Tarjan found a method whose time only grows in step with the number of dots. For a million dots it takes about a second. That was a milestone in computer science.

::: precise
Stereographic projection from a point in the interior of a face gives the equivalence of plane and sphere embeddings. Planarity testing takes linear time (Hopcroft and Tarjan, 1974), and such algorithms also return either an embedding or a forbidden subgraph.
:::

::: quiz
You see a drawing with 20 crossings. What do you know?
- [x] Not much, there may be a better drawing
- [ ] The network is not planar
> Only if all drawings have crossings is it not planar.

What is special about the outer region?
- [ ] It is always the largest
- [x] Nothing, on a ball every region can become the outer one
> Punch a hole into the region and stretch the ball flat.
:::

::: recap
One network has many drawings. Paper and ball are equally good for drawing without crossings.
:::
