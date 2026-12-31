---
title: Warm and cold
part: 5
blurb: What a metal plate has to do with holomorphic functions.
---
Heat the rim of a round metal plate in some places and cool it in others. Wait until nothing changes any more. How warm is it inside?

::: demo ca-heat
Click pieces of the edge to change them. Watch the middle.
:::

After a while each point is just as warm as the {a:average} of its surroundings. If it were colder, heat would flow in. We have met this before: it is the rule of averages from lesson 14.

::: theorem Temperatures and Holomorphic Functions
Every {g:steady temperature} on a disc is the {a:real part of a holomorphic function}, that is, its share along the line. And every such real part is a possible temperature.
:::

Functions with this rule of averages are called *harmonic*. And what is the other part, the one with $i$? Its lines of equal value are the {g:paths along which the heat flows}. They cross the lines of equal temperature at right angles, just as in lesson 8. So one holomorphic function contains both.

Everything we know about holomorphic functions now says something about plates. There is no hottest point inside, only on the edge. If the edge is known, the whole inside is known.

## One equation, many worlds

The same equation holds for the {g:electric voltage} between metal parts, for a {g:soap film} that is almost flat, for ground water, and for the flow of an ideal liquid. Someone who has solved a problem for heat has solved it for electricity as well.

There is even a game of chance behind it. Put a drunken ant on the plate and let it stagger about at random until it reaches the edge. The chance that it arrives at a *warm* piece is exactly the temperature at its starting point. Shizuo Kakutani found this in 1944.

::: precise
$u$ is harmonic if $u_{xx} + u_{yy} = 0$. On a simply connected domain $u = Re f$ with $f$ holomorphic, unique up to an imaginary constant. In the unit disc $u(re^{iθ})$ is the integral of the boundary values against the Poisson kernel $(1 - r^2)/(1 - 2r cos(θ - t) + r^2)$, divided by $2π$.
:::

::: quiz
Half the edge is at 100°, the other half at 0°. How warm is the middle?
- [x] 50°
- [ ] It depends on how the pieces are arranged
> In the middle only the average of the edge counts.

Can the hottest point lie inside the plate?
- [ ] Yes, in the middle
- [x] No, if the plate is not the same temperature everywhere
> It is the maximum principle from lesson 16.
:::

::: recap
Steady temperatures, voltages and flows are parts of holomorphic functions. Each point is the average of its surroundings.
:::
