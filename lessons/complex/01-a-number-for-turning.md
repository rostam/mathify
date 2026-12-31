---
title: A number for turning
part: 1
blurb: What do you multiply by twice to turn round?
---
Stand on a long line of numbers and look at the 3. Multiply by −1, and you are at −3. You have made a half turn around zero. Now a strange question: what must you multiply by so that doing it *twice* makes a half turn?

A quarter turn! But a quarter turn leads away from the line. You need a page and not just a line.

::: demo ca-turn
Pull the dot, or press the button four times.
:::

So let every point of the {g:page} be a number. To the right lies 1. One step up lies a new number, called {a:$i$}. The point three steps to the right and one step up is written {a:$3 + i$}. Such numbers are called {a:complex numbers}. Complex here means “made of parts”, and not “complicated”.

::: theorem The meaning of i
Multiplying by {a:$i$} is a {g:quarter turn} to the left. Two quarter turns make a half turn, so {a:$i^2 = -1$}.
:::

That is the whole secret of the “imaginary” number. In school it is often said that −1 has no root. On the line this is true. On the page it has two: a quarter turn to the left, and one to the right.

You calculate as you are used to. You only have to replace {a:$i^2$} by {a:−1} each time. For example $i(3 + i) = 3i + i^2 = -1 + 3i$. Check it in the figure.

Rafael Bombelli worked with such numbers as early as 1572. He needed them to solve equations whose answers were perfectly ordinary. But for more than two hundred years they were considered a trick. Only when Caspar Wessel, Jean-Robert Argand and Carl Friedrich Gauss drew them as points did people make their peace with them.

::: precise
$ℂ$ is the set of pairs $(x, y)$ of real numbers with componentwise addition and $(a, b)(c, d) = (ac - bd, ad + bc)$. It is a field, and it contains $ℝ$ as the pairs $(x, 0)$.
:::

::: quiz
What does multiplying by $i$ three times in a row do?
- [ ] A half turn
- [x] A three-quarter turn
- [ ] Nothing
> Three quarter turns to the left. This is the same as a quarter turn to the right, so $i^3 = -i$.

Where does $2i$ lie?
- [x] Two steps up
- [ ] Two steps to the right
> The part with $i$ says how far up you go.
:::

::: recap
Complex numbers are the points of a page. Multiplying by $i$ is a quarter turn, and therefore $i^2 = -1$.
:::
