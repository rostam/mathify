---
title: The Hodge diamond
part: 7
blurb: A hidden symmetry of holes, and a million-dollar question about it.
---
For curves, one number counts the holes. Bigger {g:shapes} have holes of several sizes: loops, bubbles, and higher versions that nobody can picture.

W. V. D. Hodge discovered in the 1930s that on a smooth complex projective shape, the holes of each size split further into types. Arrange the counts in a grid and you get a diamond.

::: demo hodge
Choose a shape. Each row counts holes of one size.
:::

::: theorem The Hodge Decomposition
On a smooth complex {g:projective variety}, the holes of each size split into {a:types}. The table of types is {a:symmetric} from left to right.
:::

## What the symmetry forbids

Look at a row with an even number of places, such as the loops. Left and right mirror each other and nothing stands in the middle. So the total must be {a:even}.

That is why a curve with $g$ holes has $2g$ independent loops. And it means a closed shape with an odd number of independent loops can never be a smooth projective variety, however hard you search for equations.

## The heart of the diamond

The centre line is special. Suppose you have a surface, and a curve drawn on it by polynomial equations. The curve wraps round the holes of the surface in some way, and its type always falls on the {g:centre line}.

Now turn it round. Suppose something sits on the centre line and is described by fractions. Must it come from shapes drawn by polynomials?

**The Hodge conjecture** says yes. It was stated in 1950, and there is no proof of the general case. For curves on surfaces it is a theorem, due to Solomon Lefschetz in 1924. In general, there is a prize of one million dollars.

The difficulty is that you must *produce* a shape from a mere shadow of one. No general method is known.

::: precise
$H^k(X, ℂ)$ is the direct sum of $H^{p,q}(X)$ over $p + q = k$, and $H^{q,p}$ is the complex conjugate of $H^{p,q}$. The Hodge conjecture: every rational class in $H^{p,p}(X)$ is a rational combination of classes of algebraic subvarieties.
:::

::: quiz
Could a smooth projective variety have exactly 3 independent loops?
- [ ] Yes
- [x] No
> The number of loops is always even, because the two halves mirror each other.

What does the Hodge conjecture predict?
- [x] That fraction-valued things on the centre line come from algebraic shapes
- [ ] That every diamond is the same
> It is a promise that a certain shadow always has an algebraic object behind it.
:::

::: recap
The holes of a complex shape come sorted into a symmetric diamond. What fills its centre is one of the great open questions.
:::
