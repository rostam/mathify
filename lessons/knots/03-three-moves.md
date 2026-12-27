---
title: Three moves are enough
part: 1
blurb: Every motion of a string in space consists of three small steps on paper.
---
If you move a string in space, its drawing changes. It bends and slides. But only now and then does something happen to the *crossings*. The amazing thing is that there are only three kinds of such events.

::: demo kt-moves
Go through the three moves. Watch the number of crossings.
:::

1. **Twist.** A loop in a single strand appears or disappears.
2. **Push under.** One strand slides under another, or comes back out.
3. **Slide past.** A strand slides past a crossing of two others.

::: theorem Reidemeister’s Theorem (1927)
Two {g:diagrams} show the {g:same knot} exactly if one can be turned into the other by the {a:three moves}.
:::

This theorem is the bridge between space and paper. From now on we can forget about space. And it gives us a recipe for proofs:

**Find something that none of the three moves changes.** A number, a colouring, a formula. Then this something belongs to the knot, not to the drawing. If two knots differ in it, they are different, once and for all. Such a thing is called an {a:invariant}. Nearly the whole course is a hunt for good invariants.

Does the theorem also give a way to *undo* a knot? In principle. But sometimes you first have to add crossings before you can remove any. How many moves could be needed was unknown for a long time. Marc Lackenby proved in 2015 that for a plain ring with $c$ crossings about {a:$(236c)^{11}$} moves are always enough. That is a huge number, but it does not explode.

::: precise
Reidemeister moves R1, R2, R3 together with planar isotopy generate ambient isotopy of diagrams. The theorem was proved by Reidemeister and independently by Alexander and Briggs. An invariant is a function on diagrams that is unchanged under R1, R2 and R3.
:::

::: quiz
What is an invariant?
- [x] Something that none of the three moves changes
- [ ] A knot that cannot be moved
> So it depends only on the knot and not on the drawing.

Which move leaves the number of crossings unchanged?
- [ ] The first
- [x] The third
> The first changes it by one, the second by two.
:::

::: recap
Three moves on paper describe every motion in space. Whatever they leave unchanged is an invariant of the knot.
:::
