---
title: Adding along a path
part: 3
blurb: Many small steps, each with its own weight.
---
You walk through hilly country. At every step you note how steep it is, and at the end you add up. What do you know then? The difference in height. And it does not matter which way you took.

But if you add up how strongly the *wind* is against you, then the way matters very much.

::: demo ca-path
Compare the two ways. For which functions does the way not matter?
:::

This is how it goes with complex numbers. Cut a {g:path} into many small steps. Each step is a small arrow, that is, a complex number. Multiply it by the {a:value of the function} at that place, and add all the products. If the steps become finer and finer, the sum settles down. This is the {a:integral along the path}.

::: theorem Integrals and Antiderivatives
If a function is the {a:derivative of a function $F$}, then its integral along {g:every path} is {a:the value of $F$ at the end minus the value at the start}.
:::

For $z^2$ such an $F$ is $z^3/3$, as in school. So only the start and the end count. It is the same as with the hills: $F$ plays the part of the height.

For the mirror image of $z$ there is no such $F$. There every way gives its own result. And you remember from lesson 7: that function was not holomorphic. Is this a coincidence? No. The next lesson brings the two together.

## Why bother?

In one dimension there is only one way from 2 to 5. In the plane there are infinitely many. That sounds like a complication, but it is a gift. If all ways give the same result, you may *choose* the most convenient one. In lesson 22 we shall go on a long detour, only because the sum is easier there.

::: precise
For a piecewise smooth path $γ: [a, b] → ℂ$ and continuous $f$, $∫_γ f dz = ∫ f(γ(t)) γ'(t) dt$. If $|f| ≤ M$ on $γ$, then $|∫_γ f dz| ≤ M$ times the length of $γ$.
:::

::: quiz
You go from a point to another one and return on a different way. The function has an antiderivative. What is the total?
- [x] 0
- [ ] Twice the first way
> On the way back everything is taken off again.

What is added up in such an integral?
- [ ] Only the lengths of the steps
- [x] Each step times the value of the function there
> Each step is an arrow. It has a direction too, and the function turns and stretches it.
:::

::: recap
An integral along a path adds up small steps, each multiplied by the value of the function. If there is an antiderivative, only the start and end count.
:::
