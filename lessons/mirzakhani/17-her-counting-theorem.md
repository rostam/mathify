---
title: Mirzakhani’s counting theorem
part: 4
blurb: The result she is most famous for.
---
Now everything comes together. How many {g:simple closed geodesics} up to length $L$ are there on a saddle surface?

::: demo simple
Choose the shape of a torus with a cusp, then raise the length. The loops are really counted.
:::

::: theorem Mirzakhani’s Counting Theorem (2008)
On a closed saddle surface with $g$ holes, the number of {g:simple closed geodesics} up to length $L$ grows like {a:a constant times $L^{6g-6}$}. The constant depends on the {g:shape} of the surface.
:::

There it is again: $6g - 6$, the number of dials from lesson 7. For the pretzel it is $L^6$. Double the length, and there are 64 times as many simple loops.

## The idea of the proof

**Loops are grid dots.** William Thurston had shown that there is a space of dimension $6g - 6$ in which simple loops, and families of them, sit like the dots of a grid. The points in between are "blurred" loops, called {g:laminations}. So the exponent is no surprise: it is the dimension, as in the last lesson.

**The form is the surface.** The "circle" consists of all points with length at most $L$ on the given surface. Its volume gives the factor in front.

**But only one type is wanted.** The simple loops themselves are like the *visible* dots, only a part of the grid. How large is their share? For this she needed two things. The renamings of the surface stir the space so thoroughly that every type must be spread evenly ({a:ergodic}, says Howard Masur's theorem). And the size of the share is found by averaging over *all surfaces*, with the volumes of part 3.

So to count loops on *one* surface, she went through the space of *all* surfaces. That is what nobody had thought of.

::: precise
For a multicurve $γ$: $s_X(L, γ) ∼ (c(γ)B(X)/b_g) L^{6g-6}$, where $B(X)$ is the Thurston measure of the unit length ball, and $b_g$ is the integral of $B$ over $M_g$. The constants $c(γ)$ are rational.
:::

::: quiz
How fast does the number of simple loops grow on a surface with 3 holes?
- [x] Like the 12th power of L
- [ ] Like the third power of L
> 6 × 3 − 6 = 12.

Where does she need the space of all surfaces?
- [x] To find the constant, by averaging over all shapes
- [ ] To make the loops shorter
> The volumes of part 3 give the average.
:::

::: recap
Simple loops grow like $L^{6g-6}$. The exponent is the number of dials, and the factor is found by averaging over all shapes.
:::
