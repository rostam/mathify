---
title: One shape, many descriptions
part: 2
blurb: Why the dials alone are not enough.
---
There is a trap in lesson 7. If you turn the twist by a *full* turn, everything fits together as before. The dial shows another number, but the surface is the same!

::: demo dehn
Slide one side by a full turn. The sheet fits again, but look at the blue loop.
:::

A full turn along a loop is called a {g:Dehn twist}. It returns the surface to itself, but it mixes up the loops: a simple one becomes a more winding one.

::: theorem The Dehn–Lickorish Theorem
All ways of {g:mapping a closed surface to itself}, without turning it inside out and up to small changes, are combinations of {a:finitely many} {g:Dehn twists}.
:::

These ways form a {a:group}, the {a:mapping class group}. It is the group of all *renamings* of a surface.

## Two spaces

- {a:Teichmüller space} is the space of all dials. It is simple, like ordinary $6g - 6$ dimensional space. But each shape occurs in it infinitely often, under different names.
- {a:Moduli space} is what you get if you identify all the names. It has each shape once, but it is folded in a complicated way.

It is like a clock. Time runs on in a straight line, but the hands return after 12 hours.

## The key to her idea

All non-separating simple loops can be turned into each other by renaming. So "add up something over *all* loops of one type" and "go through *all* names of a shape" are nearly the same thing. Mirzakhani saw how much can be made of this. In lesson 12 we shall do it.

::: precise
$M_g = T_g/Mod_g$, where $T_g$ is homeomorphic to $R^{6g-6}$ and the group acts properly discontinuously (Fricke). Lickorish: $3g - 1$ twists suffice; Humphries: $2g + 1$.
:::

::: quiz
You turn the twist by one full turn. What has changed?
- [x] Only the description, not the shape
- [ ] The shape of the surface
> Everything fits together as before, but the loops have new names.

What is the difference between the two spaces?
- [x] In moduli space each shape occurs just once
- [ ] Teichmüller space is smaller
> Teichmüller space contains each shape infinitely often, once for each naming.
:::

::: recap
Full twists change the names of the loops, but not the shape. Moduli space counts each shape once.
:::
