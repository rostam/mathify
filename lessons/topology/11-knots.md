---
title: Is it really knotted?
part: 2
blurb: Proving that a knot can never be undone, using three crayons.
---
Tie a knot in a string and join the ends. You have a mathematical {g:knot}. Can it be untangled without cutting? If you try for an hour and fail, that proves nothing. Perhaps you were not clever enough.

We need an {a:invariant}. Here is one that a child can use.

::: demo knots
Colour the strands. At each crossing, the three strands must be all one colour, or all different. Use more than one colour if you can.
:::

A strand runs from one place where the string goes under to the next. If the colouring rules can be met with more than one colour, call the knot *three-colourable*.

::: theorem Colouring proves knottedness
Moving the string never changes whether a {g:knot} is {a:three-colourable}. The plain loop is not. The {g:trefoil} is. So the trefoil {g:can never be undone}.
:::

## Why it is true

Every way of moving a string can be broken into three small moves: twist or untwist a loop, slide one strand over another, slide a strand past a crossing. This was shown by Kurt Reidemeister in 1927. For each of the three moves you check that a valid colouring stays valid. That takes a few small drawings, and then infinitely many movements are covered.

## Where the group is hiding

The figure-eight knot cannot be three-coloured, yet it is knotted too. We need something stronger.

Look at the {g:space around} the knot. A knot itself is just a circle, so its own loops tell us nothing. But loops in the surrounding space can catch on the string. Their fundamental group is called the {a:knot group}. Three-colourings turn out to be a simple shadow of it: each strand is sent to one of the three mirror flips of a triangle.

It is known that only the plain loop has the whole numbers as its group. So the group always detects a knot.

Knots matter outside mathematics as well. Cells have enzymes that cut and rejoin DNA because long strands get knotted, and biologists use knot invariants to see what those enzymes do.

::: precise
Three-colourings correspond to homomorphisms from the knot group $π_1(S^3 - K)$ to the symmetric group on 3 letters that send meridians to transpositions. The knot group is $ℤ$ only for the unknot (a consequence of Dehn's lemma, Papakyriakopoulos 1957).
:::

::: quiz
A knot is not three-colourable. What follows?
- [ ] It can be undone
- [x] Nothing yet
> The figure-eight knot is an example: not three-colourable and still knotted.

Whose fundamental group do we use to study a knot?
- [ ] That of the string
- [x] That of the space around it
> The string is always just a circle. The way it sits in space is what counts.
:::

::: recap
A simple colouring rule proves that some knots can never be undone. The full story is told by loops in the space around them.
:::
