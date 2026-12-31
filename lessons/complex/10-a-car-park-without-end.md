---
title: A car park without end
part: 2
blurb: Walk round zero, and you come out on another floor.
---
What angle does the number 1 have? Zero, of course. But 360° is just as right, and so is 720°. As long as you stand still that does no harm. Now walk around zero and let the angle grow *steadily*. After one round you are back at 1, but the angle is 360° and not 0°. The function has changed, though you are at the same place.

::: demo ca-spiral
Walk with the lower slider. What happens after a full round?
:::

For a long time people helped themselves by cutting the plane and forbidding anyone to cross. Riemann had a better idea in 1851. If the function has several values, then give it {g:several floors}. The place where you stand is then not only a point on the page but also a floor.

::: theorem Riemann’s Idea
A function with {a:several values} has {a:just one value everywhere} once it lives on a {g:surface with several floors} instead of the plane.
:::

For the {a:angle} the surface is like the ramp of a car park. Each round leads one floor up, and it never ends. The {a:logarithm} lives there too, because it consists of the length and the angle.

For the {a:square root} there are only two floors. After the first round the root has changed its sign, after the second everything is as before. Halving angles makes two rounds out of one. In the figure the floors seem to run through each other. That is only because our space is too narrow. On the real surface nobody meets anybody.

## Surfaces instead of formulas

This idea changed mathematics. The surface of a more complicated function can have holes, like a ring or a pretzel. The number of holes then says more about the function than the formula does. From this grew large parts of topology and of algebraic geometry. In the course on [algebraic geometry](17-genus.html) this number is called the genus.

::: precise
The Riemann surface of $log$ is the universal cover of $ℂ − {0}$, with $exp: ℂ → ℂ − {0}$ as the covering map. The surface of $√z$ is a double cover branched at 0 and ∞, and it is itself a sphere.
:::

::: quiz
How many floors does the cube root have?
- [ ] Two
- [x] Three
- [ ] Infinitely many
> The angle is divided by three. So it takes three rounds until everything is as before.

What happens to $√z$ after one round about zero?
- [x] It changes its sign
- [ ] It stays the same
> A full turn of $z$ is only half a turn of the root.
:::

::: recap
Functions with several values get a surface with several floors. For the logarithm it is an endless ramp, for the square root there are two floors.
:::
