---
title: An exotic four-sphere
part: 10
blurb: What was announced in December 2026.
---
On 4 December 2026 OpenAI published six papers. The claim: there **are** exotic spheres in dimension four, and even infinitely many. Levent Alpöge of Anthropic has announced a counterexample too. The last open case of Poincaré's question would then be decided, and the answer is no.

::: theorem Exotic four-spheres (announced in 2026)
There is a smooth shape of dimension 4 that is the {g:same as the 4-sphere} as rubber, but {a:not smoothly the same}.
:::

## The construction

Take two knots. From each make a four-dimensional building block: the space around the knot, drawn out along a circle. Glue the two blocks together in a suitable way. All loops can be pulled together, so by Freedman's theorem it is a sphere for rubber.

## The detective

How do you see that it is not the ordinary one? Put **surfaces** into it, for example rings, and count how many of them are truly different for a detective made from Khovanov's idea.

In the ordinary 4-sphere there is always room. Every surface can be moved into a small ball, where it becomes just a number. So nothing is truly new. In the new shape there is a ring that cannot be tucked away. Two copies, four copies, six copies: every time the detective reports something new.

::: demo px-room
Put in more pairs of rings, in the ordinary and in the new shape.
:::

## Has it been checked?

There is a computer proof in Lean of the main statement. It takes a **different route** from the papers, using ideas from physics. At least one topologist outside OpenAI has run it again, and it passed. Whether the route with the knots holds as well is still being examined. By 23 December 2026 the papers had not been reviewed.

## What is still open

- Can every smooth 3-sphere inside the 4-sphere be filled by an **ordinary** ball? This is called the Schoenflies problem.
- Is there an exotic four-sphere simple enough to draw on one page?
- What does it mean for physics that a four-dimensional world can be smooth in several ways?

::: quiz
How does the detective recognise the ordinary 4-sphere?
- [x] Every surface can be moved into a small ball there
- [ ] It is rounder
> Then every surface is only a number for the detective.

What has been checked by computer?
- [x] The main statement, by a different route from the papers
- [ ] Every claim in all six papers
> The route with the knots is still being examined by people.
:::

::: recap
According to papers from December 2026 there are exotic spheres in dimension four. Rings that cannot be tucked away give them away.
:::
