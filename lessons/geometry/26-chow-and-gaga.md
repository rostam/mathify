---
title: Why polynomials are enough
part: 6
blurb: Chow’s theorem: in a world with a horizon, every tame shape is algebraic.
---
From lesson 1 we allowed only adding, subtracting and multiplying. That left out many smooth and respectable curves, such as the {g:sine wave} of sound and light. Did we lose something important?

::: demo wave
Zoom out and count the crossings.
:::

A line meets a curve of degree $d$ in at most $d$ points (lesson 2). The sine wave crosses a line infinitely often. So {a:no polynomial of any degree} can draw it.

It seems that our subject misses a lot. Now watch what happens when we add the horizon.

## What goes wrong at the horizon

Follow the sine wave towards the horizon. It keeps wiggling, faster and faster as seen from there. At the horizon it does not settle into any reasonable shape. It is well behaved on every page, but not in the complete projective world.

What if we insist on good behaviour everywhere, including the horizon? Then something wonderful happens.

::: theorem Chow’s Theorem (1949)
A closed {g:shape} in complex projective space that is described near every point by {a:smooth power-series formulas} can be described by {a:polynomials} alone.
:::

We never asked for polynomials. We only asked for good behaviour everywhere, and polynomials came out by themselves.

## GAGA

In 1956 Serre extended this from shapes to everything living on them: functions, sheaves and maps. His paper is known by the initials of its French title, *GAGA*. It says that on projective shapes, two very different toolkits give the same answers.

- **Analysis**: calculus, waves, infinite sums.
- **Algebra**: polynomials and exact symbols.

A mathematician may start with calculus and finish with algebra in the same proof. GAGA is the bridge.

## Why it is plausible

You know a small case. A function on the sphere whose only misbehaviour is a pole at infinity grows no faster than some power $x^d$. A function that is smooth everywhere else and grows that slowly has to be a polynomial of degree at most $d$. The horizon keeps growth under control, and controlled growth means polynomial.

::: precise
Chow: every closed analytic subset of complex projective space is algebraic. GAGA: for a complex projective variety $X$, coherent algebraic sheaves and coherent analytic sheaves form equivalent categories with the same cohomology.
:::

::: quiz
How do we know the sine wave is not algebraic?
- [x] A line crosses it infinitely many times
- [ ] It is too smooth
> A curve of degree $d$ allows at most $d$ crossings with a line that is not part of it.

Which condition does the sine wave fail in Chow's theorem?
- [ ] It is not smooth on the page
- [x] It behaves badly at the horizon
> The theorem needs good behaviour everywhere in projective space.
:::

::: recap
In projective space, good behaviour everywhere forces a shape to be algebraic. Polynomials were enough all along.
:::
