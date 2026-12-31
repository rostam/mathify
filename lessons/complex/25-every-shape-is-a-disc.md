---
title: Every shape is a disc
part: 5
blurb: Riemann’s boldest theorem, from his doctoral thesis.
---
Take a square, a star, the outline of Norway. As long as it has {g:no holes}, it can be turned into a disc, without changing a single angle. Bernhard Riemann claimed this in 1851 in his doctoral thesis, at the age of 25.

::: demo ca-polygon
Move the dot in the disc and watch its partner. Add more corners.
:::

::: theorem The Riemann Mapping Theorem (1851)
Every {g:region of the plane without holes}, except the whole plane, can be mapped {a:holomorphically} one to one onto the {g:disc}.
:::

Read it slowly. The edge may be jagged like a coastline. It may be so frayed that it has no length at all. It does not matter. And the map is practically unique: choose which point goes to the middle and which direction points to the right, and everything else is fixed.

Why not the whole plane? Because of Liouville (lesson 17). The map would be bounded, and so constant.

## A proof with a gap

Riemann argued with physics. Among all possible distributions of voltage there must be one with the least energy, and that one gives the map. But *must* there be one? Karl Weierstrass pointed out that this was not proved. The idea lay in doubt for decades. William Osgood gave the first full proof in 1900. Today’s proof is short: among all maps into the disc, take the one that stretches most at the chosen point. It fills the disc.

## Useful maps

For polygons there is an explicit formula, by Hermann Schwarz and Elwin Christoffel. It is the one that runs in the figure. With such maps people calculate electric fields between plates with corners and flows around obstacles. With related maps doctors flatten the wrinkled surface of the brain so as to compare different people.

::: precise
Let $U ≠ ℂ$ be nonempty, open and simply connected, and $a ∈ U$. There is exactly one biholomorphic $f: U → 𝔻$ with $f(a) = 0$ and $f'(a) > 0$. If the boundary is a Jordan curve, $f$ extends to a homeomorphism of the closures (Carathéodory, 1913).
:::

::: quiz
Which region can *not* be turned into a disc like this?
- [ ] A star
- [x] A ring
- [ ] A half plane
> The ring has a hole. A half plane works, even though it is infinitely large.

What stays the same under the map?
- [x] Angles
- [ ] Areas
> Near the corners of the square the net is squeezed together or pulled apart, but its crossings stay right angles.
:::

::: recap
Every region without holes, except the whole plane, is a disc if only angles count.
:::
