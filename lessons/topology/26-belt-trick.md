---
title: The belt trick
part: 4
blurb: Why turning once is different from turning twice.
---
Put a cup on your palm. Turn it a full circle, keeping it upright, by passing your hand under your arm. Your arm is now badly twisted. Turn it *once more in the same direction*, this time over your head, and your arm is straight again!

You can do the same with a belt.

::: demo belt
Choose two full turns and undo them. Then try with one.
:::

A single full turn cannot be undone while the ends are held in the same direction. Two full turns can. How can {a:more} twist be easier to remove than less?

## The space of all rotations

Collect every possible way to {g:turn an object}. That collection is itself a shape, of dimension 3. A belt is a path in it: each place along the belt shows one position. When both ends point the same way, the path is a {g:loop}.

So the trick is about the {a:fundamental group} of the space of rotations.

::: theorem Dirac’s belt trick
In the {g:space of rotations}, a loop of {a:one full turn} cannot be pulled in, but a loop of {a:two full turns} can. The fundamental group has only {a:two elements}.
:::

In this group, 1 + 1 = 0. We met such torsion on the Klein bottle.

## Why it is true

Describe each rotation by an arrow: its direction is the axis, its length the angle, up to half a turn. So rotations fill a {g:solid ball}. But half a turn to the left is the same as half a turn to the right. So opposite points on the surface of the ball are the same rotation.

One full turn is a path straight through the ball, from one surface point to the opposite one, which is the same point. Its two ends always stay opposite each other, so it can never be pulled in. A *double* path has two such jumps. Slide one of them around the surface to meet the other, and they cancel.

## Nature knows

Electrons behave in this way. Turn an electron through 360° and its quantum state changes sign. Only after 720° is it back to the start. This has been confirmed in experiments with neutrons, which behave the same. Without this property there would be no chemistry as we know it.

Engineers use the trick too: it allows a rotating platform to be fed by a cable that never gets twisted up.

::: precise
$SO(3)$ is homeomorphic to real projective 3-space, so $π_1(SO(3)) = ℤ/2$. Its universal cover is $SU(2) = S^3$, the unit quaternions, which cover it twice.
:::

::: quiz
How many full turns leave a belt that can be undone?
- [ ] An odd number
- [x] An even number
> Pairs of full turns cancel. One left over cannot be removed.

What has to happen to an electron before its state is the same as before?
- [ ] One full turn
- [x] Two full turns
> It behaves like the belt, not like a cup without an arm.
:::

::: recap
The space of rotations has a loop that vanishes when you walk it twice. You can feel it in your own arm.
:::
