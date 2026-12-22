---
title: The most land for the least fence
part: 1
blurb: Queen Dido’s problem, about 2800 years old.
---
According to legend, Queen Dido was promised as much land as she could enclose with the hide of one ox. She cut the hide into a very long thin strip. Then she had to decide: which shape encloses the most?

::: demo fence
All these fields have the same length of fence. Add corners.
:::

::: theorem The Isoperimetric Theorem
Among all closed {g:curves} of the same length $L$, the {g:circle} encloses the largest area. For every curve with area $A$, {a:$4πA ≤ L^2$}, and only the circle reaches equality.
:::

## Everyone knew it, nobody could prove it

The Greeks were sure of the answer. In 1838 Jakob Steiner gave beautiful arguments. For example, if a shape has a dent, flip the dent outwards. The fence stays the same and the land grows. So the best shape has no dents.

But there was a gap. Steiner showed that any shape *except the circle* can be improved. That does not yet show that a best shape exists. By the same reasoning, 1 would be the largest whole number, since every other one can be improved by squaring it. Karl Weierstrass closed the gap around 1870.

This is a lesson for the whole subject: when you look for the best shape, first make sure there is one.

## One dimension up

Among all closed surfaces with the same area, the {g:sphere} encloses the most space. That is why soap bubbles are round. The soap film pulls itself as small as it can, while the air inside keeps its volume.

::: precise
For a domain in $n$-dimensional space with volume $V$ and boundary area $S$, $S^n ≥ n^nω_nV^{n-1}$, where $ω_n$ is the volume of the unit ball.
:::

::: quiz
Why was Steiner's argument incomplete?
- [ ] He only looked at squares
- [x] He did not show that a best shape exists
> "Everything else can be improved" is not the same as "this one is best".

Why are soap bubbles round?
- [x] A sphere holds a given volume with the least surface
- [ ] The air is spinning
> The film shrinks as far as the trapped air allows.
:::

::: recap
For a given length, the circle encloses the most. For a given surface, the ball holds the most.
:::
