---
title: Forty-eight to one
part: 4
blurb: A law of chance that holds on every pretzel.
---
Take a pretzel in the saddle world, in any shape. Among all its very long simple loops, choose one at random. Is it {g:non-separating} or {g:separating}?

::: demo toss
Draw some loops at random.
:::

::: theorem Mirzakhani’s Frequency Theorem (2008)
Among long simple loops, each {g:type} has a {a:fixed share}. This share is a {a:fraction}, and it is {a:the same for every shape} of the surface.
:::

::: theorem The case of two holes
On {g:every surface with two holes}, long {g:non-separating} simple loops are {a:48 times as frequent} as {g:separating} ones.
:::

This is astonishing. You can squeeze the surface until it can hardly be recognized. The loops get other lengths, and there will be more or fewer of them. But the ratio is 48 to 1 for all eternity.

## Why the shape drops out

Look at the counting theorem. The number is a product: one factor for the {a:type of loop}, one for the {g:shape of the surface}, and the power of $L$. If you compare two types on the same surface, the shape factor cancels.

## A small correction, and what it teaches

In the worked example of her article the ratio is 6 to 1. Later, Vincent Delecroix, Élise Goujard, Peter Zograf and Anton Zorich found two slips in the arithmetic. The method was right, and it gives 48. Mark Bell then drew huge numbers of random loops on a computer, and found about 48.07 to 1. Even the best make slips, and mathematics can correct itself.

::: precise
The frequency of $γ$ is $c(γ)/∑c(γ')$. In genus 2: $c(sep)/c(nonsep) = 1/48$. In high genus separating curves become exponentially rare (Delecroix, Goujard, Zograf and Zorich).
:::

::: quiz
You change the shape of the pretzel. What happens to the ratio 48 to 1?
- [x] It stays the same
- [ ] It depends on how thin the arms are
> The factor for the shape cancels in the comparison.

About how many of 490 long random loops are separating?
- [x] 10
- [ ] 48
> One in 49: for each separating loop there are 48 others.
:::

::: recap
The types of simple loops have fixed shares that do not depend on the shape. On a pretzel it is 48 to 1.
:::
