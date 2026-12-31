---
title: No angle is lost
part: 2
blurb: Bend the plane, and every right angle stays right.
---
Draw squared paper on a sheet of rubber. Pull at it, and the squares become crooked. Now bend the paper with a holomorphic function.

::: demo ca-grid
Slide back and forth. Look at the crossings.
:::

The lines become parabolas, circles, spirals. But wherever two of them cross, the angle is still 90°. That follows from the last lesson: each tiny piece is only turned and enlarged. And neither changes an angle.

::: theorem Holomorphic Maps are Conformal
Wherever the {a:derivative is not 0}, a holomorphic function {g:keeps all angles}, in size and in direction.
:::

Such maps are called *conformal*. What happens where the derivative *is* zero? Look at $z^2$ at the point 0. There the angles are doubled: a right angle becomes a straight line. In the painting the colours go round twice there.

## A map for sailors

In 1569 Gerhard Mercator drew a map of the world that was conformal. If a sailor steers with a fixed angle to north, the course is a straight line on this map. The price: Greenland looks as large as Africa, though it is fourteen times smaller. Angles are right, sizes are not. Today’s online maps still use almost the same projection, because street corners then look right in every town.

Mercator’s map is a holomorphic function in disguise. First project the globe onto the plane as in lesson 5, then take the {a:logarithm}. Circles around the pole become horizontal lines, and rays become vertical ones, if you turn the paper.

## In a picture by Escher

The artist M. C. Escher drew a gallery in 1956 in which a picture winds into itself. He left a white spot in the middle. In 2003 the mathematician Hendrik Lenstra and his colleagues found the formula behind it: a conformal map made of a logarithm, a turn and an exponential function. With it they filled the spot.

::: precise
If $f$ is holomorphic near $z$ and $f'(z) ≠ 0$, then $f$ is locally invertible with holomorphic inverse and preserves oriented angles. If $f'$ has a zero of order $m - 1$ at $z$, angles there are multiplied by $m$.
:::

::: quiz
What does a conformal map keep?
- [ ] Areas
- [x] Angles
- [ ] Lengths
> Sizes may change a great deal from place to place. Greenland is the proof.

Two streets cross at 60°. At what angle do they cross on a conformal map?
- [x] 60°
- [ ] It depends on the place
> Every angle stays as it is.
:::

::: recap
Holomorphic functions bend the plane without changing any angle, except where the derivative is zero.
:::
