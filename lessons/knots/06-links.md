---
title: Rings that hold each other
part: 1
blurb: Counting signs tells whether two rings hang together. Mostly.
---
With several strings you get a {g:link}. The simplest one consists of two rings, like the links of a chain. Can one prove that they cannot be pulled apart?

Give each ring a direction. At every crossing of the *two different* rings there are two cases. Rotate the upper strand by the shorter way onto the lower one. If you turn it to the left, note {a:+1}, otherwise {a:−1}. Add up everything and halve it. This is the {a:linking number}.

::: demo kt-linking
Tap crossings to change them. Look at the number and at whether the rings come apart.
:::

::: theorem The Linking Number (Gauss, 1833)
The {a:linking number} of two {g:rings} is not changed by any motion. If it is {a:not zero}, the rings {g:cannot be pulled apart}.
:::

You can check it with the three moves. The first involves only one string and does not count. The second brings a +1 *and* a −1. The third only shifts crossings.

But be careful: zero does not mean separate! In {g:Whitehead’s link} the number is 0, and yet the rings hold together. Even more beautiful are the {g:Borromean rings}, the last example. There any *two* of them are separate. Cut one, and the other two fall apart. Only all three together hold.

Carl Friedrich Gauss came upon the linking number when he studied electric currents and the paths of asteroids. It is thus the oldest invariant in the whole field, and it counts how often a current runs through a loop of wire.

::: precise
$lk(K_1, K_2)$ is half the sum of signs over crossings between the components. Gauss’s integral computes it from the curves. The Borromean rings are detected by Milnor’s triple linking number $μ(123) = ±1$, or by the Jones polynomial.
:::

::: quiz
Two rings have linking number 0. What follows?
- [ ] They can be pulled apart
- [x] Nothing certain
> Whitehead’s link has the number 0 and still holds.

What happens to the Borromean rings if one is cut?
- [x] The other two come apart
- [ ] The other two still hold
> No two of them are linked with each other.
:::

::: recap
The linking number counts how often one ring runs through another. If it is not zero, they hold together. If it is zero, everything is open.
:::
