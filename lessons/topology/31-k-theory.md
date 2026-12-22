---
title: Twisted bundles and K-theory
part: 5
blurb: A cohomology theory made from twists, with a rhythm of 2 and 8.
---
Over a circle you can stand a line on every point in two ways: plain, or with a half twist. What if you twist more?

::: demo twist
Add half twists and follow the arrow.
:::

As a strip of paper, each number of twists looks different. But for the {g:bundle} itself, without regard to how it sits in space, only {a:even or odd} matters. By lesson 26 this is no surprise: in a roomier space, two full turns can be undone, and with one more dimension still, so can a single one.

## Adding bundles

If over each point you have a line and also a second line, put them together to make a plane. So bundles can be {a:added}. They can be multiplied as well. Alexander Grothendieck's idea was to allow subtraction too, just as negative numbers extend counting numbers. The result is a ring, called {a:K-theory}.

Michael Atiyah and Friedrich Hirzebruch showed around 1960 that it behaves like cohomology. It obeys nearly all the same rules, but it is built from twists in place of holes. It was the first great example of the invented theories of the last lesson.

::: theorem Bott Periodicity (1957)
As the dimension of the {g:sphere} grows, the bundles over it {a:repeat in a rhythm}: with period {a:2} for complex bundles, and with period {a:8} for ordinary real ones.
:::

For the real case the pattern is: 2, 2, 0, ℤ, 0, 0, 0, ℤ, and then again from the start. After the chaos of lesson 28, such regularity is astonishing. Physicists found the same rhythm of 2 and 8 when they classified new materials called topological insulators.

## Which spheres can be fully combed?

::: theorem Adams’s Theorem
A sphere can be combed in {a:as many independent directions as it has dimensions} only if its dimension is {a:1, 3 or 7}.
:::

These match the only number systems in which you can divide and lengths multiply: the complex numbers (dimension 2), the quaternions (4) and the octonions (8), one more each time. Frank Adams proved the key fact in 1960 with a very long argument. With K-theory, he and Atiyah later fitted it on a few lines, or, as people like to say, on a postcard.

::: precise
$K(X)$ is the Grothendieck group of complex vector bundles on compact $X$. Bott periodicity: the infinite unitary group satisfies $π_k(U) = π_{k+2}(U)$, and for the orthogonal group $π_k(O) = π_{k+8}(O)$. Parallelisability of $S^1, S^3, S^7$ only: Bott–Milnor, Kervaire 1958, via Hopf invariant one: Adams 1960.
:::

::: quiz
A band has 7 half twists. As a bundle, it is the same as
- [ ] the plain band
- [x] the Möbius band
> 7 is odd. The arrow comes back upside down.

What is the rhythm for complex bundles?
- [x] 2
- [ ] 8
> The rhythm of 8 is for real bundles.
:::

::: recap
Bundles can be added and subtracted, which gives K-theory. It repeats in a perfect rhythm and solves problems that defeat ordinary cohomology.
:::
