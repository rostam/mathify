---
title: Multiplying holes
part: 3
blurb: Cohomology, which can tell apart shapes that homology confuses.
---
Here are two different {g:shapes}. One is a doughnut. The other is a sphere with two circles attached at one point, like a balloon with two rings. Both have Betti numbers 1, 2, 1. Homology sees no difference.

But there is one. On the doughnut, the two loops *cross each other*. On the balloon, they have nothing to do with the sphere.

::: demo crossloops
Choose two loops on a doughnut. How often must they cross?
:::

## Measuring instead of walking

Think of holes as things you walk round. Now think of the opposite: a {a:measuring device} that tells you *how often* a walk went round. For the doughnut there are two basic devices. One counts turns along the ring, the other turns through the hole.

These devices form {a:cohomology}. For simple shapes it contains the same numbers as homology, so it may seem pointless. The advantage is that measurements can be {a:multiplied}. Holes cannot.

::: theorem The cup product
Cohomology is a {a:ring}: a device of size $p$ and one of size $q$ multiply to give a device of size $p + q$. Every {g:continuous map} respects this multiplication.
:::

On the doughnut, multiplying the two basic devices gives the basic device of size 2. It counts crossings with signs, which is the formula in the figure. On the balloon with rings, the same product is {a:zero}. So the two shapes are different, even for homotopy.

Notice something odd. If you swap the two loops, the sign changes: $a$ times $b$ is minus $b$ times $a$. Crossing from the left is the opposite of crossing from the right.

## Electric voltage

You have met cohomology in physics. In a circuit, voltage is a measurement on edges. If you can give every point a height so that voltage is the difference of heights, then going round any loop gives zero. If not, something passes through the loop. "Measurements that do not come from heights" is precisely size 1 cohomology.

::: precise
$H^n(X; R)$ is the homology of the dual cochain complex. With the cup product, $H^*(X; R)$ is a graded ring with $ab = (-1)^{pq} ba$. For the torus over $ℤ$ it is the exterior algebra on two generators of degree 1.
:::

::: quiz
Why was cohomology needed to tell the two shapes apart?
- [x] They have the same Betti numbers but different multiplication
- [ ] Homology cannot be computed for doughnuts
> The numbers agree. The product does not.

A loop goes (1, 0) and another goes (2, 0) on the doughnut. How often must they cross?
- [x] 0 times
- [ ] 2 times
> 1 × 0 − 0 × 2 = 0. Both run along the ring and can be kept apart.
:::

::: recap
Cohomology measures holes, and measurements can be multiplied. The multiplication sees how holes interact.
:::
