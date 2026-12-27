---
title: Cutting all crossings
part: 4
blurb: A simple game with loops, which shook mathematics.
---
Now comes the most surprising chapter of the course. It starts with a game. At each crossing you may cut the string and join it again without a crossing. There are two ways of doing this, called {a:A} and {a:B}.

::: demo kt-states
Tap the crossings to switch between A and B. How many loops are left?
:::

If you cut *all* crossings, only {g:loops} without crossings remain. Count them. With 3 crossings there are 2 × 2 × 2 = 8 ways, with $n$ crossings $2^n$.

Now give each way a value: a factor $A$ for each A-cut, a factor $1/A$ for each B-cut, and a factor $d$ for each loop except the first. Add everything up. The result is called the {a:bracket}.

::: theorem Kauffman’s Bracket (1987)
If you choose {a:$d = -A^2 - A^{-2}$}, then {g:the second and third move} change {a:nothing} in the bracket. The {g:first move} only brings a {a:simple factor}.
:::

Why this strange $d$? Try the second move. Two crossings give four ways of cutting. Three of them look alike, up to a loop. So that these three cancel, $d$ has to be exactly this. The third move then follows from the second for free!

You can correct the factor of the first move by adding up the signs of the crossings. Then you have a real invariant. Louis Kauffman found this route in 1985 and could hardly believe it. It is so simple that it could have been discovered a hundred years earlier.

::: precise
$⟨crossing⟩ = A⟨0⟩ + A^{-1}⟨∞⟩$, $⟨D ∪ O⟩ = (-A^2 - A^{-2})⟨D⟩$, $⟨O⟩ = 1$. Under R1 the bracket is multiplied by $-A^{±3}$. With writhe $w$, the polynomial $(-A^3)^{-w}⟨D⟩$ is an invariant, and $t = A^{-4}$ gives the Jones polynomial.
:::

::: quiz
How many ways of cutting are there with 5 crossings?
- [ ] 10
- [x] 32
> Two choices per crossing: 2 × 2 × 2 × 2 × 2.

Why is d chosen in just this way?
- [x] So that the second move changes nothing
- [ ] So that the numbers become small
> The other terms then cancel each other.
:::

::: recap
Cut all crossings in all ways, count loops and add up. With the right weights, this gives something that belongs to the knot.
:::
