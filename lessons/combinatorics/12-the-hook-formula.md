---
title: The hook formula
part: 3
blurb: A formula so simple that its discoverer could hardly believe it.
---
How many ways are there to fill a shape? Take one box and look at the {g:hook} that hangs on it: the box itself, all the boxes to its right and all the boxes below it.

::: demo ac-hooks
Tap a box. The pink one and the pale ones form its hook.
:::

Write the length of its hook into each box. Then multiply all these numbers.

::: theorem The Hook Length Formula (1954)
The number of {g:standard tableaux} of a shape with $n$ boxes is {a:$n!$ divided by the product of all hook lengths}.
:::

For 3 + 2 + 1 the hooks are 5, 3, 1, 3, 1, 1. Their product is 45, and 720 : 45 = {a:16}. That is all! Nothing about it is hard, and it is still surprising that the division always comes out even.

The story goes that James Sutherland Frame found the formula in May 1953, when Gilbert de Beauregard Robinson was visiting him. Robinson could hardly believe that anything so simple was true. A few days later Frame presented it at a lecture. Robert Thrall was in the audience, and he was amazed, for he had just proved the same thing himself.

## Why does it work?

Here is a tempting idea. Throw $n$ numbers into the boxes at random. For a tableau, each box must hold the smallest number in its hook. In a hook with 5 boxes the chance is 1 in 5. Multiply all the chances, and you get the formula!

But beware: one may multiply chances only if the events do not influence each other. Hooks overlap, so this is *not* a proof. That the result is right all the same is a small miracle.

A true proof with chance was found in 1979 by Curtis Greene, Albert Nijenhuis and Herbert Wilf. Start in a random box and jump to a random other box of its hook, again and again, until you reach a corner. Put the largest number there, and carry on with the rest. In the end every tableau is {a:equally likely}. So you even get a method for drawing one at random.

::: precise
$f^λ = n!/∏ h(u)$, over all boxes $u$ of $λ$. In the $q$-version, $∑ q^{maj(T)} = q^{b(λ)}[n]_q!/∏ [h(u)]_q$ with $b(λ) = ∑ (i - 1)λ_i$.
:::

::: quiz
The shape 2 + 2 has the hooks 3, 2, 2, 1. How many tableaux are there?
- [x] 2
- [ ] 12
> 24 : 12 = 2.

Why is the reasoning with independent chances not a proof?
- [x] The hooks overlap, so the events influence each other
- [ ] Chance is not allowed in mathematics
> There is a proper proof with chance, but it takes a different way.
:::

::: recap
Multiply all the hook lengths and divide $n!$ by the result. That is the number of ways to fill the shape.
:::
