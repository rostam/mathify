---
title: Breaking shapes into atoms
part: 3
blurb: Shapes factor into pieces, much as whole numbers factor into primes.
---
The number 60 breaks into 2 × 2 × 3 × 5, and no further. Those are its primes. {g:Shapes} have primes too.

::: demo split
Slide the number to zero and watch what happens to the curve.
:::

At zero, the curve $xy = 0$ falls apart into two lines. Neither line can be broken up any further. A shape that cannot be written as two smaller varieties glued together is called {g:irreducible}. Irreducible shapes are the atoms of geometry.

## How the algebra sees it

Gluing shapes is multiplying equations (lesson 3). So splitting shapes is *factoring* equations.

- $x^2 - y^2$ factors as $(x - y)(x + y)$. Its shape is two lines.
- $x^2 + y^2 - 1$ does not factor. The circle is an atom.

For a curve in the plane, breaking it into pieces and factoring its equation are the same job.

::: theorem Every shape has finitely many pieces
Every {g:variety} is a union of {g:finitely many irreducible pieces}, and there is only {g:one way} to do it.
:::

## Why it is true

If the shape is not an atom, split it. If a piece is not an atom, split that too. Could this go on forever? Each split gives a smaller shape, and a smaller shape needs extra equations. An endless chain would need an endless supply of useful new equations, which lesson 4 forbids. So the splitting stops.

Emmy Noether saw that this one idea, *chains must stop*, is behind a great many theorems. Rings with this property are called {a:Noetherian} in her honour.

## Do not trust your eyes

The hyperbola $xy = 1$ looks like two pieces, but its equation does not factor. With complex numbers included, the two branches are joined, and you can walk from one to the other without crossing zero. It is a single atom.

::: precise
A variety $V$ is irreducible exactly when its ideal $I(V)$ is prime: if $fg$ is in the ideal then $f$ or $g$ is. The decomposition matches writing a radical ideal as a finite intersection of prime ideals (Lasker and Noether).
:::

::: quiz
How many irreducible pieces does $xy(x - y) = 0$ have?
- [ ] 1
- [ ] 2
- [x] 3
> One line for each factor: $x = 0$, $y = 0$ and $x = y$.

Why can't the splitting go on forever?
- [x] Because useful new equations must run out
- [ ] Because shapes have finitely many points
> A circle has infinitely many points and is still a single atom. What is finite is the supply of new equations.
:::

::: recap
Every shape is built from finitely many atoms, in just one way. Factoring equations finds them.
:::
