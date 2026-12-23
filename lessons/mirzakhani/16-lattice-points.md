---
title: Practice: counting dots in a circle
part: 4
blurb: The simple idea that her great counting proof is modelled on.
---
Before we come to her theorem, a warm-up. Draw a grid of dots at whole-number places, and a circle around the centre. How many dots are inside?

::: demo dots
Enlarge the circle. Compare the number of dots with the area.
:::

::: theorem Counting by area
The number of {g:grid dots} in a large {g:circle} is about its {a:area}. So it grows with the {a:square} of the radius.
:::

The reason is simple: each dot owns one little square. The circle is filled with as many squares as its area says, apart from some trouble at the edge, which matters less and less.

It works for every other form too. Take an egg instead of a circle and enlarge it. The *form* enters through its area. The *growth* is always the square, since the paper has two dimensions. In three dimensions it would be the third power.

## Only the visible dots

Now count only the dots that you can see from the centre, because no other dot is in the way. These are the pairs without a common divisor, like (2, 3), but not (4, 6).

::: theorem Visible dots
Among the {g:grid dots} in a large circle, the share of {g:visible} ones approaches {a:$6/π^2$}, about {a:61 percent}.
:::

From lesson 5 we know that these pairs are just the {g:simple loops on a torus}! So we have already counted simple loops on the simplest surface: their number grows with the square of the length. And once more $π^2/6$ appears, turned upside down.

::: precise
$\#(Z^2 ∩ RΩ) ∼ R^2 area(Ω)$. The density of primitive vectors is $1/ζ(2) = 6/π^2$.
:::

::: quiz
You double the radius of a large circle. How many times as many dots are inside?
- [x] About 4 times
- [ ] About 2 times
> The area grows with the square of the radius.

Which of these dots can you see from the centre?
- [x] (3, 5)
- [ ] (3, 6)
> (3, 6) is hidden behind (1, 2).
:::

::: recap
Dots are counted by area. The dimension gives the growth, and the form gives the factor in front.
:::
