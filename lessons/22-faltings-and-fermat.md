---
title: Holes against fractions
part: 5
blurb: Faltings’ theorem, and what it says about Fermat’s famous margin note.
---
In about 1637 Pierre de Fermat wrote in the margin of a book that $a^n + b^n = c^n$ has no solution in positive whole numbers once $n$ is bigger than 2. He claimed to have a wonderful proof that did not fit in the margin.

Turn it into geometry. Divide by $c^n$, and call $a/c$ by the name $x$ and $b/c$ by the name $y$. Now we want points with {a:fraction coordinates} on the {g:curve} $x^n + y^n = 1$.

::: demo fermat
Raise the power and see what happens to the fraction points.
:::

At power 2 the curve is a circle, covered in fraction points (lesson 16). At power 3 the crowd is gone. What changed? The {g:number of holes}.

::: theorem Faltings’ Theorem (1983)
A smooth {g:curve} with {g:two or more holes}, whose equation uses only fractions, has only {a:finitely many} points with fraction coordinates.
:::

Mordell guessed this in 1922, and for sixty years nobody could prove it. Gerd Faltings did it at the age of 28 and won the Fields Medal.

## The whole story in three lines

- **No holes**: no fraction points, or infinitely many, made by a dial.
- **One hole**: none, or as many as a finite starter kit can build. That may be finitely or infinitely many.
- **Two or more holes**: always finitely many.

A question about *whole numbers and fractions* is answered by looking at a *stretchy complex surface* and counting its holes. This is perhaps the clearest example of why algebraic geometry matters.

## And Fermat?

For powers of 4 and up, Fermat's curve has at least 3 holes. So Faltings shows there are only finitely many fraction points for each power. That is close to Fermat's claim, but not all of it, because "finitely many" is not "only the obvious ones".

The full claim was proved by Andrew Wiles, with help from Richard Taylor, and published in 1995. The idea: a solution to Fermat's equation could be used to build an {g:elliptic curve} so strange that it cannot exist. The proof runs through the ideas in this course and well beyond. It would not have fitted in the margin.

::: precise
Let $C$ be a smooth projective curve of genus $g ≥ 2$ over a number field $K$. Then $C(K)$ is finite. The proof gives a bound on the number of points, but no known method finds them all for every curve.
:::

::: quiz
A smooth plane curve of degree 4 has 3 holes. Its equation uses only fractions. How many fraction points can it have?
- [ ] None
- [x] Some finite number, perhaps zero
- [ ] Infinitely many
> Three is at least two, so Faltings applies.

Why is Faltings' theorem not enough to prove Fermat's claim?
- [x] It says finitely many, but not which ones
- [ ] It only works for circles
> There could still have been a few unexpected solutions. Wiles ruled them out.
:::

::: recap
The more holes a curve has, the fewer fraction points it can carry. Geometry controls arithmetic.
:::
