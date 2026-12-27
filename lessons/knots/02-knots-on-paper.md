---
title: Knots on paper
part: 1
blurb: A drawing with gaps contains everything you need to know.
---
A knot lives in space. We draw it on paper: we look at it from one side and note, at each {g:crossing}, which strand lies above. The lower strand gets a small gap. Such a drawing is called a {g:diagram}.

::: demo kt-flip
Tap crossings to swap above and below. The text tells you which knot you have made.
:::

Try it with the trefoil. If you swap a single crossing, it falls apart into a plain ring. So the outline alone says little. The gaps decide.

The smallest number of crossings with which a knot can be drawn is its {a:crossing number}. For the trefoil it is 3, for the figure-eight knot 4. A bad drawing can have a thousand crossings and still show a plain ring.

::: theorem Few crossings, no knot
Every {g:closed string} that can be drawn with {a:one or two crossings} is a {g:plain ring}.
:::

You can check that by hand, since there are only a few drawings with one or two crossings. So the trefoil, if it is really knotted, is the simplest knot of all.

Here is another surprise. Take *any* drawing of a knot and only change crossings. You can always reach the plain ring: walk along the string and make sure that you pass every crossing *above* on your first visit. Then the string descends steadily like a spiral slide, and it can be laid out flat.

::: precise
A diagram is a generic projection with over and under information at each double point. The crossing number $c(K)$ is the minimum over all diagrams. A descending diagram represents the unknot.
:::

::: quiz
What does the gap in a drawing mean?
- [x] This strand passes below
- [ ] The string is cut here
> The string itself has no gap. It is only hidden.

What is the crossing number of a knot?
- [ ] The number of crossings in any drawing
- [x] The smallest number of crossings over all drawings
> A drawing can have far more crossings than needed.
:::

::: recap
A diagram shows which strand lies above at each crossing. The fewest possible crossings are called the crossing number.
:::
