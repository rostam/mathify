---
title: Knots in real rope
part: 6
blurb: How much rope, how many sticks and how many bends does a knot need?
---
So far the string has been infinitely thin. Real rope has a thickness, and then new questions arise. How *short* can the rope be for a trefoil?

::: demo kt-sticks
Knots made of straight sticks. Turn them. All bends together are worked out below.
:::

If the rope is one centimetre thick, the trefoil needs about {a:16.4} centimetres. That was found by computer. It is proved that less than 15.66 is impossible. The exact value is unknown for *every* single knot! Only for some links is it known.

Easier to count are {g:sticks}. With five sticks no knot is possible. With six you can make a trefoil, with seven a figure-eight knot. Chemists are interested in that, since molecules are chains with stiff pieces.

And finally the bends. Whoever goes around a plain ring turns by 360 degrees in total.

::: theorem The Fáry–Milnor Theorem (1949)
Whoever runs once along a {g:knotted string} turns by {a:more than 720 degrees} in all.
:::

John Milnor proved this as a student aged 18. The idea: measure the height of the string. If there is just one highest point, the string goes up once and down once. Then it is not knotted. So in *every* direction there are at least two highest points. And the average number of highest points over all directions is exactly the total turning divided by 360 degrees.

So a knot has a price, in rope, in sticks and in bends. In November 2026 a preprint appeared in which a general lower limit for the rope was nearly doubled, with the help of an AI model.

::: precise
Total curvature $∫κ ds > 4π$ for nontrivial knots. Ropelength of the trefoil: at least 15.66 (Denne, Diao and Sullivan, 2006), numerically about 16.37, measured in units of the diameter. Stick numbers: 6 for $3_1$, 7 for $4_1$, 8 for $5_1$ and $5_2$ and for all knots with 6 crossings. For all knots with $c$ crossings: $L ≥ 2.0996 c^{3/4}$ (Klotz, arXiv 2611.14234, a preprint written with the help of ChatGPT).
:::

::: quiz
How many sticks does the simplest knot need?
- [ ] 5
- [x] 6
> With five it is not possible.

Why does a knot need more than 720 degrees?
- [x] In each direction it has at least two highest points
- [ ] It has at least two crossings
> With only one highest point the string could be laid out flat.
:::

::: recap
Real knots need a certain amount of rope, sticks and bends. The bends always amount to more than 720 degrees.
:::
