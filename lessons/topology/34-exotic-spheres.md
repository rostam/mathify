---
title: Spheres that are not spheres
part: 5
blurb: Milnor’s 1956 discovery that shook geometry.
---
Rubber may be stretched into a shape with corners. Sometimes we want to be stricter and allow only {g:smooth} changes, with no corners or creases at any time. You need this for calculus: for speed, for forces, for flowing water.

Does the difference matter? In dimensions 1, 2 and 3 it does not. If two smooth shapes are the same as rubber, they are also the same smoothly. Everybody assumed that this went on forever.

In 1956 John Milnor was studying certain bundles: 3-spheres standing over a 4-sphere, a cousin of the Hopf fibration. He found one that seemed contradictory. One calculation showed that it was a {g:7-dimensional sphere}. Another showed that it could not be. For a while he thought he had made a mistake. Then he understood that both were right.

::: theorem Milnor’s Theorem (1956)
There are {g:smooth shapes} that are the {g:7-dimensional sphere} as rubber, but {a:cannot be matched} with it smoothly.
:::

They are called {g:exotic spheres}. If you lived on one, you could make smooth maps of every region. But put together, your calculus would differ from calculus on the ordinary sphere.

::: demo exotic
How many smooth spheres are there in each dimension?
:::

## Counting them

In dimension 7 there are 28, if mirror images are counted separately. They even form a {a:group}: cut a small ball out of each of two spheres and sew the rims together. After 28 steps you are back at the ordinary sphere.

Michel Kervaire and Milnor showed in 1963 how to find the numbers. The answer is made mostly of the {a:stable homotopy groups of spheres} from lesson 28. So the wild table is not a curiosity: it counts the different kinds of calculus on a sphere.

::: theorem Kervaire–Milnor (1963)
In every dimension {a:except possibly 4}, there are only {a:finitely many} smooth spheres.
:::

## The strange case of four

Dimension 4 is the exception. For a long time nobody knew whether an exotic 4-sphere exists. In December 2026 two groups announced that one does. Their proofs have passed checks by computer, and mathematicians are now reading them ([lesson 35](topology-35-open-questions.html)). For ordinary four-dimensional *space* the situation is extraordinary. In every other dimension, flat space allows just one kind of calculus. In dimension 4 there are {a:uncountably many}. This was shown in the 1980s, starting from the work of Simon Donaldson and Michael Freedman. Dimension 4, as it happens, is the dimension of space and time together.

::: precise
The group $Θ_n$ of oriented homotopy $n$-spheres up to $h$-cobordism is finite for $n ≠ 4$ in this sense, with $Θ_7 = ℤ/28$. It is an extension of a subgroup of coker $J$ by the cyclic group $bP_{n+1}$.
:::

::: quiz
What is exotic about an exotic sphere?
- [ ] It has a hole
- [x] It is a sphere as rubber, but not smoothly
> Homology, homotopy and rubber geometry cannot see the difference.

Which dimension was the last to resist the question "is there an exotic sphere at all?"
- [x] 4
- [ ] 7
> In dimension 7 the answer has been known since the 1960s: 28 smooth spheres. How many there are in dimension 4 is not known.
:::

::: recap
Some spheres can be stretched into the usual one but not smoothly. How many there are is governed by homotopy groups of spheres.
:::
