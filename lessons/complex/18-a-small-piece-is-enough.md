---
title: A small piece is enough
part: 4
blurb: From a crumb you can bake the whole loaf.
---
Give a biologist one bone, and with luck they can tell you the animal. Give a mathematician a tiny piece of a holomorphic function, and they can tell you the *whole* function. No luck is needed.

::: theorem The Identity Theorem
If two holomorphic functions agree on a {g:tiny stretch}, then they agree {a:everywhere} on the connected region where they live.
:::

Why? On the stretch you can read off all the derivatives. With them you know the series from lesson 15, and so the function in a whole circle. Within this circle choose a new centre near the edge. The new circle sticks out a little beyond the old one. And so on, from disc to disc.

::: demo ca-continue
Add disc after disc. What happens when you have gone round the trouble spot?
:::

This is called *analytic continuation*. In this way a function that at first is only defined in a small region wins more and more land. There is never a choice. If it can be continued at all along your way, then in exactly one manner.

But look: after a full round the root comes back with the opposite sign. The way decides after all, whenever it encloses a gap. That is lesson 10 again, now discovered by the function itself. The Riemann surface is everything you can reach by continuing.

## A sum that makes no sense

The endless sum 1 + 2 + 4 + 8 + … has no value. But the function $1 + x + x^2 + x^3 + …$ is {a:$1/(1 - x)$} as long as $x$ is small. The fraction makes sense at $x = 2$ too, and there it is −1. So “1 + 2 + 4 + 8 + … = −1” is wrong as a sum, but right as a continuation. Physicists use such values, and in lesson 29 a famous one will turn up.

::: precise
Let $f$, $g$ be holomorphic on a connected open set $U$. If they agree on a set with an accumulation point in $U$, then $f = g$. Continuation along homotopic paths, along which it always exists, gives the same result (monodromy theorem).
:::

::: quiz
Two holomorphic functions agree on a line one millimetre long. What follows?
- [ ] They agree nearby, perhaps
- [x] They are the same function
> Each is fixed by any small piece, however tiny.

When can continuing on two different ways give two different results?
- [x] If there is a trouble spot between the ways
- [ ] Never
> If there is none, one way can be moved into the other and nothing changes.
:::

::: recap
A holomorphic function is known completely as soon as you know a tiny piece of it. It can be continued disc by disc, in one way only.
:::
