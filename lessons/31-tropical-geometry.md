---
title: Geometry with straight sticks
part: 7
blurb: Tropical geometry replaces curves by skeletons you can draw with a ruler.
---
Here is a strange arithmetic. To "add" two numbers, keep the larger one. To "multiply" them, add them in the usual way.

- 3 "plus" 5 is 5.
- 3 "times" 5 is 8.

It looks like a joke, but most familiar rules still hold. It is called {a:tropical} arithmetic, in honour of Imre Simon, a computer scientist from Brazil who helped begin it.

Draw the shape of a degree 1 equation in this arithmetic and you get three rays leaving one point. That is a {g:tropical line}.

::: demo tropical
Move the two tropical lines around.
:::

Two ordinary lines meet in one point. So do two tropical ones. It looks like a children's toy, and it obeys the theorem.

::: theorem Tropical Bézout
Two {g:tropical curves} of degrees $d$ and $e$ meet in {a:$d$ times $e$} points, counted with multiplicity.
:::

## Where the sticks come from

Take a real complex curve and look at it on a scale where only the *size* of numbers matters, measured by number of digits. Then zoom out very far. Smooth arms shrink to thin lines, and the curve collapses to its {g:skeleton}.

The strange arithmetic comes from this too. A number with 5 digits plus one with 3 digits usually has 5 digits: the larger wins. If you multiply them, the numbers of digits roughly add.

## Why a skeleton is useful

A skeleton keeps a surprising amount of information: the degree, often the holes (as closed loops of sticks), and the number of meetings.

::: theorem Mikhalkin’s Correspondence Theorem (2005)
Counting complex {g:curves} through given points gives the same answer as counting {g:tropical curves} through points, each with a suitable {a:weight}.
:::

So you can find the 12 cubics of the last lesson by drawing stick figures and adding up their weights. A deep question becomes a puzzle on squared paper.

The same arithmetic appears in train timetables, because a train that waits for two others leaves when the *later* one arrives. It has also been used to design auctions for a central bank.

::: precise
Tropical polynomials are $max$ of finitely many expressions $c + ix + jy$. The tropical curve is where the maximum is attained at least twice. It is the limit of the images of complex curves under $(x, y) → (log_t |x|, log_t |y|)$ as $t$ grows.
:::

::: quiz
In tropical arithmetic, what is 4 "times" 6?
- [ ] 24
- [x] 10
- [ ] 6
> Multiplying becomes adding.

And 7 "plus" 7?
- [ ] 14
- [x] 7
> Keep the larger one. When they are equal, that is 7.
:::

::: recap
Tropical geometry shrinks curves to stick figures that still count correctly.
:::
