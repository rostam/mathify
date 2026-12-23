---
title: Unfolding the impossible
part: 3
blurb: Her key trick, carried out completely in one page.
---
We want the volume of moduli space, but the region is awkward. Watch how Mirzakhani turns the problem around. We do it for the torus with a cusp.

**Step 1.** Take the number 1/2 and add it up over the whole space. Of course you get {a:half the volume}.

**Step 2.** By McShane, 1/2 is a sum over all simple loops. So we add up, for every *shape* and for every *loop* on it, the value $1/(1 + e^ℓ)$.

**Step 3.** Now think of pairs: {g:a shape together with one marked loop}. Such pairs have a simple description! Cut along the marked loop. What is left is one pair of pants, fixed by the length $ℓ$. Then there is just the twist, from 0 to $ℓ$. No awkward region any more, no other conditions.

**Step 4.** So for each length $ℓ$ the twist contributes a factor $ℓ$, and we need the area under the curve $ℓ/(1 + e^ℓ)$.

::: demo integral
Move the slider to the right. What does the area approach?
:::

It is $π^2/12$. That is half the volume. So the volume is $π^2/6$, just what we measured in lesson 10. No squares needed to be counted.

::: theorem Mirzakhani’s Integration Formula
{a:Adding up over moduli space} a sum over {g:all simple loops of one type} is the same as {a:adding up over lengths and twists} of {g:one loop}, multiplied by the {a:volume of the moduli space} of the {g:cut surface}.
:::

## Why this is so clever

The hard thing about moduli space is that each shape has infinitely many names. The sum over all loops *also* goes through infinitely many names. The two infinities cancel each other. What was the difficulty becomes the tool.

::: precise
For a non-separating $γ$ in genus $g > 2$ and $f_γ(X) = ∑f(ℓ_α(X))$ over the orbit of $γ$: the integral of $f_γ$ over $M_g$ is ½ times the integral of $f(ℓ) ℓ V_{g-1,2}(ℓ, ℓ)$ over $ℓ > 0$.
:::

::: quiz
Why are shapes with a marked loop simpler than shapes alone?
- [x] Cut along the marked loop, and just a length and a twist are left
- [ ] There are fewer of them
> There are more of them, but they have an easy description.

Where does the factor ℓ in the area come from?
- [x] From the twist, which runs from 0 to ℓ
- [ ] From McShane's identity
> For each length there is a whole range of twists of size ℓ.
:::

::: recap
Mark a loop, cut along it, and the awkward region disappears. This way the volume $π^2/6$ comes out exactly.
:::
