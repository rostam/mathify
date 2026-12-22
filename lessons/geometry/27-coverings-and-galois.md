---
title: Walking in circles
part: 6
blurb: How roots swap places, and why there is no formula for degree five.
---
Every number except zero has two square roots. For 4 they are 2 and −2. Easy enough. But try to follow the roots while the number goes for a walk.

::: demo monodromy
Walk the black dot once around zero. Do the roots come home?
:::

The number returns to its start, but its two square roots have {a:swapped}. After a second lap they are home again.

Picture a spiral car park. Each floor lies above the one below. Drive once round and you are above where you began, on another floor. Such a multi-storey shape is called a {g:covering}. Here the special feature is that the top floor leads back to the bottom one.

## Symmetry of equations

In 1830 Évariste Galois, aged 18, studied which shuffles of an equation's solutions leave all their relations intact. These shuffles form the {a:Galois group}. He died in a duel at 20.

Grothendieck saw that walking around loops and shuffling solutions are the same thing.

::: theorem Grothendieck’s Galois Theorem
The {g:finite coverings} of a connected shape match the ways a single {a:group} can {a:shuffle finite sets}. For ordinary shapes the shuffles come from walking round loops. For number systems the group is Galois's.
:::

So even the fractions have a kind of "loop group". It is one of the most studied and least understood objects in mathematics.

## No formula for degree five

There are formulas using roots for equations of degree 2, 3 and 4. Niels Henrik Abel proved in 1824 that for degree 5 none exists. Loops show why.

By walking the *coefficients* of an equation around loops, you can shuffle its solutions in any way you like. But a formula made from arithmetic and roots can only be shuffled in a limited, layered fashion. For 5 solutions, there are 120 shuffles, and they are too tangled to be built in layers. So no such formula can produce the solutions.

## Holes on a clock

Lesson 21 left a puzzle: how can a scatter of dots have holes? Coverings are the answer. You cannot draw a loop on a scatter of dots, but you *can* list its coverings using algebra. Counting coverings in place of loops led to *étale cohomology*, the tool that settled the Weil conjectures.

::: precise
For a connected scheme $X$ with a base point, finite étale covers of $X$ are equivalent to finite sets with a continuous action of a profinite group, the étale fundamental group. For $X = Spec K$ it is the absolute Galois group of $K$.
:::

::: quiz
A number walks once around zero. What happens to its three cube roots?
- [ ] Nothing
- [x] Each moves to the place of the next one
- [ ] Two swap and one stays
> Each turns by a third of a circle. After three laps they are home.

What takes the place of loops for shapes made of dots?
- [x] Coverings
- [ ] Bigger dots
> Coverings can be described with equations, so they make sense in any number system.
:::

::: recap
Going round a loop shuffles solutions. Coverings and Galois groups are two views of that one idea.
:::
