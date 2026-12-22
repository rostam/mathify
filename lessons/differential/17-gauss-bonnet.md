---
title: The books always balance
part: 3
blurb: The theorem that ties bending to holes.
---
Take a ball of clay. Its curvature is positive everywhere. Now press a dent into it. Around the dent you create saddles, where $K$ is negative. And the bottom of the dent and its rim become more strongly curved. Add up everything over the whole surface.

::: demo totalcurv
Deform the ball. Watch plus, minus and total.
:::

The total does not move by even a millionth.

::: theorem The Gauss–Bonnet Theorem
The {a:total curvature} of a {g:closed surface} is {a:360 degrees times its Euler number}. For a ball that is 720 degrees, for a doughnut 0, and for a surface with $g$ holes {a:$720(1 - g)$}.
:::

The Euler number is corners minus edges plus faces, for any way of cutting the surface into pieces. It counts holes, and it knows nothing about bending. The [topology course](topology-03-euler-characteristic.html) tells its story.

## Why it is true

Cut the surface into triangles made of geodesics. By the last lesson, the curvature in each triangle is its angles minus 180. Now add up all triangles. The angles around each corner make 360. So the total is 360 times the number of corners, minus 180 times the number of faces. Each face has three edges, and each edge is shared by two faces. Put that in, and out comes 360 times corners minus edges plus faces.

## What you can do with it

- A doughnut can never have positive curvature everywhere, however you make it. Its total must be zero.
- A closed surface with two or more holes must have saddle points somewhere.
- The bumps on a planet need no measuring all round: the total is known in advance.

**Local bending, added up, gives the global shape.** It is the turning theorem of lesson 3, one dimension higher. Much of modern geometry is a search for more theorems of this kind.

::: precise
$∫_MK dA = 2πχ(M)$ for every closed surface $M$ with any Riemannian metric.
:::

::: quiz
A doughnut has a region of positive curvature. What else must it have?
- [x] A region of negative curvature
- [ ] A sharp edge
> The total has to be zero, so the positive part must be balanced.

You reshape a football into a pear. What happens to its total curvature?
- [ ] It rises, since the pear has a tip
- [x] It stays at 720 degrees
> Still no holes, so the Euler number is still 2.
:::

::: recap
Total curvature depends only on the number of holes. You may move curvature around, but you can never create or destroy it.
:::
