---
title: Everything cancels except the rim
part: 4
blurb: One theorem that contains most of calculus.
---
A field of wheat with wind blowing over it. You walk around the edge and note at each step how much the wind helps you. The total tells you how strongly the air *swirls* inside, although you never went in.

::: demo stokes
Cut the field into smaller loops. Add up all their totals.
:::

## Why it works

Cut the field into small squares and walk around each one. Two neighbouring squares share an edge, and they walk along it in opposite directions. So everything inside cancels. Only the outer rim has no neighbour, and it survives.

That is the whole proof. It works for squares and cubes and in every dimension.

::: theorem Stokes’s Theorem
Add up the {a:change of a quantity} throughout a {g:region}. The result is {a:the total of that quantity} on the {g:rim} of the region.
:::

You may have met special cases.

- The region is a road from A to B, and the rim is its two ends. Total climb equals the height at B minus the height at A.
- The region is a room, and the rim is its walls. Whatever flows out through the walls must have come from inside.

## The right things to add up

What can be added up along curves, over surfaces and through volumes, in a way that does not depend on the coordinates? The answer is called a {a:differential form}. There is one operation on them, called $d$, which measures change. And doing it twice always gives zero: $dd = 0$.

It is the mirror image of a fact from topology: a rim has no rim. From it one can count the holes of a world with nothing but calculus.

::: precise
For a compact oriented $n$-manifold $M$ with boundary and an $(n-1)$-form $ω$: $∫_Mdω = ∫_{∂M}ω$.
:::

::: quiz
Why do the inner edges cancel?
- [x] Each is walked twice, in opposite directions
- [ ] The wind is weak there
> What helps one neighbour hinders the other by the same amount.

Water neither appears nor disappears in a tank, and the tank stays full. What flows out through the walls in total?
- [x] As much as flows in
- [ ] That depends on the shape
> There is no source inside, so the total over the rim is zero.
:::

::: recap
Change inside equals total on the rim. Many laws of physics are this one theorem in different clothes.
:::
