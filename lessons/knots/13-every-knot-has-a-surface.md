---
title: Every knot is an edge
part: 3
blurb: Dip a knot into soapy water, and a surface stretches across it.
---
If you dip a wire ring into soapy water, a film forms, with the wire as its edge. This also works with a knotted wire. But often the film has *only one side*, like a Möbius strip. Can one always find a surface with *two* sides, so that it could be painted pink on one and blue on the other?

::: demo kt-seifert
Look at the knot, then at the circles, and then at the bands between them.
:::

Herbert Seifert found a recipe in 1934 that always works.

1. Give the string a direction.
2. Cut every {g:crossing} and join the ends so that the direction is kept. Only simple {g:circles} are left over.
3. Fill each circle with a disc. If circles lie inside one another, stack the discs.
4. At each former crossing join the discs by a band with a *half twist*.

::: theorem Seifert’s Theorem (1934)
Every {g:knot} is the {g:edge} of a {g:surface with two sides}.
:::

Why does it have two sides? The directions of the circles tell for each disc which side is up. The half twists fit together exactly.

What is that good for? About surfaces we know everything: they are discs with a number of handles. So a surface turns a question about strings into a question about handles. The next lesson turns this into a number, and the one after that into a formula.

By the way, the surface lies in space without touching itself. But one knot can have *very many* different surfaces. With every surface you find, you can make another by adding a handle.

::: precise
A Seifert surface is a compact connected oriented surface $F ⊂ S^3$ with $∂F = K$. Seifert’s algorithm on a diagram with $c$ crossings and $s$ circles yields $χ(F) = s - c$, hence genus $(c - s + 1)/2$. The existence theorem goes back to Frankl and Pontryagin (1930).
:::

::: quiz
Why is a soap film not always suitable?
- [ ] It bursts too quickly
- [x] It can have only one side
> For Seifert’s method you need two sides.

What does each crossing become in Seifert’s surface?
- [x] A band with a half twist
- [ ] A hole
> The discs come from the circles.
:::

::: recap
Every knot is the edge of a surface with two sides. Seifert’s recipe makes it from discs and twisted bands.
:::
