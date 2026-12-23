---
title: One more than the dimension
part: 25
blurb: Borsuk's question.
---
On a line, 2 pieces are enough. In the plane, 3. In space, {a:4}, as was proved in the middle of the last century. Do you see the pattern? **It is always one more than the dimension.**

And you really do need that many. Take points that are all equally far apart: on a line 2, in the plane {g:a triangle} with 3, in space {g:a tetrahedron} with 4. No two of them may lie in the same piece, for otherwise it would have the full diameter.

::: demo px-simplex
Turn the shape. Each corner needs its own colour.
:::

In 1933 Borsuk asked whether one more than the dimension is always enough. For balls it is, for all smooth bodies without edges it is, and for everything that people could picture it is as well.

::: theorem Smooth bodies (Hadwiger, 1946)
{g:A body without dents and with a smooth surface} in dimension $d$ can always be cut into {a:$d + 1$} pieces of smaller diameter.
:::

For 60 years nearly everybody believed that this holds for all shapes. But nobody could prove it beyond dimension 3.

::: precise
Borsuk's question: can every bounded set in $R^d$ be divided into $d + 1$ parts of smaller diameter? For $d = 3$ this was shown by Perkal (1947) and Eggleston (1955).
:::

::: quiz
How many pieces does a tetrahedron need?
- [x] 4
- [ ] 3
> Its four corners are all equally far apart, so each needs a piece of its own.

What was Borsuk's question?
- [x] Whether one more than the dimension is always enough
- [ ] Whether every body has a diameter
> For smooth bodies the answer is yes.
:::

::: recap
In dimensions 1, 2 and 3 one more piece than the dimension is enough. Borsuk asked whether this always holds.
:::
