---
title: The perfect sandwich cut
part: 3
blurb: The Borsuk–Ulam theorem and its delicious consequence.
---
Here is a statement that sounds false. *At this moment there are two exactly opposite places on Earth with the same temperature and the same air pressure.*

It is true at every moment, and no weather data are needed.

::: theorem The Borsuk–Ulam Theorem
Every {g:continuous map} from a sphere to the plane sends some pair of {g:opposite points} to {a:the same point}. The same is true one dimension up, and so on.
:::

"Continuous" only means that nearby places have nearby values. Two numbers for each place, temperature and pressure, make a map to the plane.

## Warm up on a circle

Use only the equator and only temperature. Stand at some place and compare with the opposite one. Say you are 3 degrees warmer. Now walk halfway round. You have changed roles with the opposite place, so now you are 3 degrees *colder*. Somewhere on the way the difference passed through {a:zero}.

For two numbers at once, the difference becomes an arrow, and we need more. Suppose the arrow were never zero. As you walk half the equator, the arrow must turn to its opposite: a half turn, plus perhaps some full turns. By symmetry the second half does the same. So the total number of turns is {a:odd}. But the equator can be pulled in over the northern half of the sphere, so the total must be {a:zero}. Zero is not odd, and we are done.

## The sandwich

::: demo sandwich
Drag the two foods. One straight cut halves both.
:::

::: theorem The Ham Sandwich Theorem
Any {g:three objects} in space, such as bread, ham and bread, can all be cut exactly in half by {a:one flat cut}. In the plane, one straight cut halves two objects.
:::

Every direction of the knife has one position that halves the bread. Opposite directions describe the same cut with sides swapped. Now apply Borsuk–Ulam to the amounts of the other two foods on one side.

The theorem has also settled questions about fair division and about colouring networks that seem to have nothing to do with spheres.

::: precise
There is no continuous map $f$ from $S^n$ to $S^{n-1}$ with $f(-x) = -f(x)$. For general $n$ the proof uses the cohomology ring of projective space with coefficients mod 2.
:::

::: quiz
How many objects can always be halved by one flat cut in ordinary space?
- [ ] 2
- [x] 3
- [ ] 4
> As many as there are dimensions.

Why can the number of turns not be zero in the proof?
- [x] Each half contributes the same amount, which includes a half turn, so the total is odd
- [ ] Because the Earth rotates
> Twice "a half plus a whole number" is odd.
:::

::: recap
On a sphere, some two opposite points always agree. One consequence: one cut halves a whole sandwich.
:::
