---
title: Three kinds of gaps
part: 4
blurb: Harmless, orderly or completely wild. There is nothing else.
---
Sometimes a function has no value at a single point, because the formula divides by zero there. What does it look like near such a gap? One could think that anything is possible. But there are only {a:three} kinds.

::: demo ca-holes
Zoom in on each of the three. Which one never becomes calm?
:::

- **Harmless.** The function stays bounded near the gap. Then the gap was only an accident of writing. One can fill it with a value, and all is smooth.
- **A pole.** The values grow beyond all limits, from whatever side you come. This is orderly. In white you see where the function is infinite.
- **Wild.** Neither the one nor the other. The technical word is *essential*.

::: theorem Picard’s Great Theorem (1879)
Near a {g:wild gap} a function takes on {a:every value infinitely often}, with at most {a:one exception}, however close to the gap you stay.
:::

Think about what that means. Draw a circle around the gap, smaller than an atom. In it the function $e$ to the power $1/z$ takes the value 5, and the value $-3 + 7i$, and every other, infinitely many times. Only 0 is missing.

## Why the harmless one is astonishing

Bernhard Riemann showed that *bounded* is already enough for harmless. In school this would be false: the function that is −1 to the left of zero and 1 to the right is bounded and yet has a jump that nothing can repair. Holomorphic functions cannot do that. They know no jumps and no corners. Either they explode, or they are perfectly smooth, or they go completely mad.

::: precise
An isolated singularity is removable if $f$ is bounded nearby, a pole if $|f| → ∞$, and essential otherwise. In the Laurent series $∑ c_n (z - a)^n$ over all integers $n$ this means no negative powers, finitely many, or infinitely many. Casorati, Sokhotski and Weierstrass showed that near an essential singularity the values are dense.
:::

::: quiz
Near a gap a function always stays between length 0 and length 10. What kind is it?
- [x] Harmless
- [ ] A pole
- [ ] Wild
> Bounded is enough. The gap can be filled.

How do you recognise a wild gap when zooming in?
- [ ] It becomes white
- [x] The colours never become calm
> All colours come back again and again, at every scale.
:::

::: recap
A single gap is either harmless, a pole or wild. Near a wild one, the function takes on almost every value infinitely often.
:::
