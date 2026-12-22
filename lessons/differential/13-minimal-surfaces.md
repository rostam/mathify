---
title: What soap films know
part: 2
blurb: Surfaces that cannot be made any smaller.
---
Dip a wire loop into soapy water and lift it out. A film stretches across it. The film pulls itself together and settles into the {g:surface} with the least area it can find nearby.

::: demo soap
Pull the two rings apart. What happens to the film between them?
:::

## Balance at every point

What does such a surface look like close up? If it bulged at some point, it could save area by flattening the bulge. So at each point the two principal curvatures must cancel: as much up as down. Half their sum is called the {a:mean curvature} $H$.

::: theorem Soap films are balanced
A surface that has the {g:least area} for its rim has {a:mean curvature zero} at every inner point: the two principal curvatures are {a:equal and opposite}.
:::

So a soap film is a saddle everywhere, or flat. It can never form a cap. For a cap you need air pressure, and then it is a bubble.

## Does every loop have a film?

Nature always seems to find one. But the mathematical proof took a long time. The question is named after Joseph Plateau, a Belgian physicist who studied soap films when he was already blind.

::: theorem Plateau’s Problem (Douglas; Radó, 1930–31)
Every reasonable {g:closed loop} in space is the rim of a {g:disc-shaped surface} of {a:least area}.
:::

Jesse Douglas received one of the first two Fields Medals for it in 1936.

## Where it is used

The roof of the Olympic stadium in Munich was designed with the help of soap films. Such a roof carries its tension evenly and wastes no material. The same surfaces appear in certain plastics and in the wing scales of some butterflies.

::: precise
$H = (κ_1 + κ_2)/2$. The first variation of area in the normal direction $f$ is $-2∫Hf$, so critical points of area have $H = 0$. The film between two equal rings is the catenoid $r = a cosh(z/a)$.
:::

::: quiz
Can a soap film have a point like the top of a dome?
- [ ] Yes
- [x] No
> At a dome both curvatures have the same sign, so they cannot cancel.

What do the two principal curvatures of a soap film do?
- [x] They add up to zero
- [ ] They multiply to zero
> Balance means the sum is zero. The product is then negative or zero.
:::

::: recap
Soap films show surfaces of least area. Their two bendings cancel everywhere.
:::
