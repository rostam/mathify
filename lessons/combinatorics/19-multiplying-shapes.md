---
title: Multiplying shapes
part: 4
blurb: Two shapes go in, a list of shapes comes out.
---
Multiply two Schur polynomials. The result is symmetric, so it can be written with Schur polynomials again. Which ones, and how often each?

::: demo ac-times
Choose two shapes. The blue boxes are added to the pink shape.
:::

So one can multiply {g:shapes}! With a single box it is easy: add a box in every possible place. For larger shapes there is a rule by Dudley Littlewood and Archibald Richardson from 1934.

Put a number into each box of the second shape: a 1 in each box of its first row, a 2 in each of the second and so on. Now add these numbered boxes to the first shape, so that rows do not fall and columns rise. One more condition: read the new boxes row by row *from right to left*. At no moment may there have been more 2s than 1s, or more 3s than 2s.

::: theorem The Littlewood–Richardson Rule
The number of times a {g:shape} appears in a {a:product of two shapes} is the {a:number of fillings} that obey this rule. In particular it is {a:never negative}.
:::

In the product of 2 + 1 with itself, the shape 3 + 2 + 1 appears *twice*. This is the smallest case in which something appears more than once.

The rule had a hard life. The two authors proved it only for simple cases. A proof by Robinson from 1938 had gaps. Complete proofs appeared only in the 1970s, by Schützenberger and by Glânffrwd Thomas. Gordon James wrote about it in 1987: he had once been told that the rule helped to get men on the Moon, but was not proved until after they had got there. The first part of the story, he added, might be an exaggeration.

The numbers are important because the same ones appear in *four* places: when multiplying Schur polynomials, when putting together worlds of symmetry, in the question of the next lesson about sums of tables, and when counting lines in space.

::: precise
$s_μ s_ν = ∑ c^λ s_λ$ where $c^λ = c^λ_{μν}$ counts semistandard skew tableaux of shape $λ/μ$ and content $ν$ whose reverse reading word is a lattice word. Computing $c^λ_{μν}$ is #P-complete, while deciding whether it is positive takes only polynomial time.
:::

::: quiz
What do you get if you multiply the shape 2 + 1 by a single box?
- [x] 3 + 1, 2 + 2 and 2 + 1 + 1
- [ ] Only 3 + 1
> There are three places where a box can be added.

What does it mean that the numbers *count* something?
- [x] They cannot be negative
- [ ] They are always 1
> With a formula full of plus and minus this would not be clear at all.
:::

::: recap
Shapes can be multiplied. The rule of Littlewood and Richardson says, by counting fillings, how often each shape appears.
:::
