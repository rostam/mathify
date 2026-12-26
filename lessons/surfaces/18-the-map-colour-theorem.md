---
title: The map colour theorem
part: 4
blurb: Twelve cases, 78 years and a professor of French.
---
Is Heawood’s number really needed? For this you have to draw, on each surface, as many countries as possible that *all touch each other*. In the language of dots: join as many dots as possible, all with each other. So it is the question of lesson 16.

::: demo tg-countries
Seven countries on the torus. Choose one: it touches all six others.
:::

Lothar Heffter saw in 1891 that Heawood had only claimed this. He settled some cases. After that hardly anything happened for sixty years. Then Gerhard Ringel took it up. The problem splits into {a:twelve cases}, according to the remainder when you divide the number of dots by 12. For each case a different construction plan is needed.

In 1967 only three cases were left. Ringel went to California, to Ted Youngs. Working together, they solved the last ones at the beginning of 1968. A few small numbers of dots still resisted. They were completed by hand, among others by Jean Mayer, a professor of *French literature*, who loved such puzzles.

::: theorem The Map Colour Theorem (Ringel and Youngs, 1968)
On every {g:surface with $g$ handles}, $g$ at least 1, {a:Heawood’s number of colours} is not only enough but is {a:sometimes really needed}.
:::

So the question was solved for *all surfaces with holes* before it was solved for a plain sheet of paper. On the holey surfaces one drawing decides everything. On paper the largest group of countries that all touch has four members, but that alone does not prove that four colours are enough. For maps can also need many colours for more hidden reasons.

::: precise
$χ(S_g) = H(g)$ for $g ≥ 1$; it is attained by $K_{H(g)}$. Dirac (1952) and Albertson and Hutchinson (1979): on every surface other than the sphere and the Klein bottle, a graph that needs $H$ colours contains $K_H$.
:::

::: quiz
How do you show that Heawood’s number is needed on a surface?
- [x] By drawing that many countries which all touch each other
- [ ] By counting all maps
> If all touch each other, every country needs its own colour.

Why were there twelve cases?
- [ ] There are twelve surfaces
- [x] It depends on the remainder when the number of dots is divided by 12
> The 12 comes from the formula $(n - 3)(n - 4)/12$.
:::

::: recap
Ringel and Youngs proved that Heawood’s number is exactly right on all surfaces with handles. The ball had to wait until 1976.
:::
