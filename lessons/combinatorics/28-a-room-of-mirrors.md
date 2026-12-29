---
title: A room of mirrors
part: 5
blurb: Shuffling cards is walking through mirrors.
---
Put two mirrors at an angle and a flag between them. You see many flags. With the right angle the pictures fit together perfectly, as in a kaleidoscope.

::: demo ac-mirrors
Move the flag. The blue numbers count the mirrors between you and each region.
:::

With three mirrors through one point, at angles of 60 degrees, there are {a:6} regions. That is $3!$, and it is no coincidence. Swapping two numbers *is* a mirror! Take a point in space with the coordinates $(x, y, z)$. Swapping $x$ and $y$ reflects it in the plane $x = y$. So the {g:symmetric group} of lesson 7 is a room of mirrors, and its inversions are the {a:number of mirrors} between you and your image.

::: theorem Coxeter’s Theorem (1935)
The {g:finite rooms of mirrors} can be listed completely: {a:three endless families} and {a:six exceptions}, plus the simple kaleidoscopes with two mirrors.
:::

The six exceptions are the symmetries of a few special solids. The largest, $E_8$, lives in eight dimensions and has 696,729,600 regions.

Much of this course can be told again for each of these groups: with other mirrors there are other Catalan numbers, other tableaux and other questions about lines. If something holds for *all* of them, there must be a deeper reason. If it holds only for shuffles, one has to look more closely.

In 1979 David Kazhdan and George Lusztig found polynomials for each pair of regions in such a room. They measure how badly a certain space is crumpled at one place. In all examples their coefficients were {a:not negative}. For rooms that come from geometry this could soon be shown. For the others there was no space. In 2012 Ben Elias and Geordie Williamson solved this just as in the last lesson: they built the algebra without the space.

::: precise
A Coxeter group is $⟨s_1, …, s_n⟩$ with a relation $(s_is_j)^m = 1$ for each pair, where $m = 1$ if $i = j$. The finite irreducible ones are $A_n$, $B_n$, $D_n$, $I_2(m)$, $E_6$, $E_7$, $E_8$, $F_4$, $H_3$ and $H_4$. Kazhdan–Lusztig polynomials have nonnegative coefficients for every Coxeter group (Elias and Williamson).
:::

::: quiz
What do 5 mirrors in the plane give, with equal angles?
- [x] 10 regions
- [ ] 5 regions
> There are always twice as many regions as mirrors.

What does the swap of $x$ and $y$ do in space?
- [x] It reflects in the plane $x = y$
- [ ] It turns by 90 degrees
> Points with $x = y$ do not move, and all others change sides.
:::

::: recap
Swapping two things is a reflection. So permutations form a room of mirrors, and there is a complete list of all such rooms.
:::
