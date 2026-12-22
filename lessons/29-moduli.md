---
title: A map of all curves
part: 6
blurb: Moduli spaces, where every point is itself a shape.
---
Lines can be catalogued by a shape. What about curves? Could there be a map on which every place *is* a curve, and nearby places are nearly the same curve?

::: demo moduli
Drag the yellow point over the map on the left and watch the curve on the right.
:::

Such a map is called a {g:moduli space}. You are looking at one for {g:elliptic curves}, before a last tidying step: different points of this map can give the same curve drawn at another size.

## Reading the map

- Inside the pointed region, curves come in two visible pieces. Outside, one.
- On the {a:blue border}, the curve gets a singular point. The two sides cannot be joined without passing through a sharp or crossing curve, at least with ordinary numbers.
- At the tip of the border sits the cusp.

The border itself comes from an equation: $4a^3 + 27b^2 = 0$. Even the catalogue of shapes is an algebraic shape.

## How big is the map?

Bernhard Riemann worked this out in 1857, and named the numbers *moduli*.

::: theorem Riemann’s count
All smooth curves with $g$ {g:holes}, for $g$ at least 2, form a {g:space} of dimension {a:$3g - 3$}.
:::

With 2 holes there are 3 independent ways to vary a curve. With 3 holes there are 6. With 1 hole there is just 1, and with none there are 0, because all curves of genus 0 are the same.

## Adding the edge

The map has a missing edge. As you walk towards the border, a smooth curve gets pinched, and then it is no longer smooth, so it falls off the map. In 1969 Pierre Deligne and David Mumford completed it. They allowed curves with a few simple crossings, and nothing worse. The finished map has no missing edges, just as the projective plane has none.

Maps like this are used in string theory, where a moving loop of string sweeps out a surface with holes. To predict what happens, physicists add up over every possible surface, which means over the whole map.

::: precise
The moduli space $M_g$ is a quasi-projective variety, irreducible of dimension $3g - 3$ for $g ≥ 2$. The space of stable curves is a projective compactification. Because some curves have symmetries, the best version is a *stack*.
:::

::: quiz
What is the dimension of the space of all smooth curves with 5 holes?
- [ ] 5
- [x] 12
- [ ] 15
> 3 × 5 − 3 = 12.

What did Deligne and Mumford add at the edge?
- [x] Curves with simple crossings
- [ ] Curves with more holes
> Pinching a loop on the surface until it closes gives a crossing.
:::

::: recap
A moduli space is a map whose points are shapes. Studying the map tells you about all the shapes at once.
:::
