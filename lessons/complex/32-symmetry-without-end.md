---
title: Symmetry without end
part: 6
blurb: A function with so much symmetry that it knows secrets about numbers.
---
You know functions that repeat when you move sideways. Now add a second, stranger move: {a:$-1/z$}, a flip about a half circle. Both together create endlessly many moves, each a Möbius map (lesson 9). They act on the {g:upper half} of the plane.

::: demo ca-modular
Move the dot down. With sideways steps and flips it always comes back to the white room.
:::

::: theorem The Room of the Modular Group
With {a:sideways steps and flips} every point of the {g:upper half plane} can be brought into the {g:white room}. Apart from its edge, there is {a:exactly one} place for it there.
:::

Every point of this room stands for a {g:form of tile} from the last lesson, and so for an elliptic curve. The square sits at $i$. The function in the figure gives each form of tile its own number. It is called {a:$j$}.

Functions with this kind of symmetry are called *modular*. There are so few of them that they are forced into astonishing equations. If two of them agree in the first few numbers, they agree in all. So one can prove statements about infinitely many numbers by checking three or four.

::: theorem Jacobi’s Four Squares (1834)
Write a number as a {g:sum of four squares}. The number of ways is {a:8 times the sum of its divisors that are not multiples of 4}.
:::

## Monsters and cannonballs

The function $j$ has a series that begins with 1, 744, {a:196884}. In 1978 John McKay noticed that 196883 is the number of dimensions in which the *Monster* first acts, the largest of the exceptional finite symmetries. Chance? People called it *moonshine*. Richard Borcherds proved the connection in 1992 and received the Fields Medal for this work.

In 2016 Maryna Viazovska used modular functions to show how balls are packed most densely in 8 dimensions. And Andrew Wiles proved Fermat’s Last Theorem by showing that certain elliptic curves come from modular functions. Complex analysis solves riddles about whole numbers. Nobody would have expected that when it began.

::: precise
A modular form of weight $k$ satisfies $f((az + b)/(cz + d)) = (cz + d)^k f(z)$ for $SL_2(ℤ)$ and is holomorphic at the cusp. The spaces $M_k$ are finite-dimensional. $j: SL_2(ℤ)$ acting on $ℍ → ℂ$ is a bijection on orbits, and $ℂ(j)$ is the field of modular functions.
:::

::: quiz
Which two moves create all the symmetry?
- [x] A step sideways and a flip
- [ ] A turn and a stretch
> Written as formulas: $z + 1$ and $-1/z$.

Why can one prove so much with modular functions?
- [ ] They are easy to draw
- [x] There are only few, so a few numbers fix them
> If two agree at the start, they agree for ever.
:::

::: recap
Modular functions keep their form under endlessly many moves. There are few of them, and this makes them a tool for deep facts about numbers.
:::
