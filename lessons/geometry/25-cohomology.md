---
title: Measuring what will not fit
part: 6
blurb: Cohomology turns “it nearly works” into a number.
---
M. C. Escher drew a staircase on which monks climb forever and end where they began. Every corner looks fine. Only the whole is impossible.

::: demo stairs
Set each staircase. Can you make the loop close?
:::

Each staircase makes sense alone. Neighbours join properly. Yet unless the climbs add up to zero, you cannot give every corner a height. The trouble is not in any one place. It is in the *loop*.

{a:Cohomology} measures exactly this kind of trouble. It asks: how many truly different ways are there for local pieces to fit locally but fail globally?

## Holes make it happen

If the courtyard in the middle were filled with solid ground, with stairs across it, you could shrink your walk to a point, and no net climb would be possible. The failure needs a {g:hole} to go round.

So cohomology detects holes using only algebra. For a smooth closed curve, the number of independent failures for functions is the {g:genus}.

::: theorem Serre’s Finiteness Theorem (1955)
For a {g:projective variety} and any sensible sheaf on it, the ways of failing to glue are described by {a:finitely many numbers}. If you allow enough poles, all the failures {a:disappear}.
:::

## An old friend explained

In lesson 19, Riemann–Roch had a mysterious correction. Now we can say what it is.

- The functions that *do* exist are counted by $h^0$.
- The failures to glue are counted by $h^1$.
- The theorem says $h^0 - h^1 = d - g + 1$.

So the correction is the number of failures. With plenty of poles the failures vanish, and the simple rule is exact.

This changed how people work. When something cannot be done, do not stop. Ask how many reasons there are, and count those.

::: precise
For a coherent sheaf $F$ on a projective scheme over a field, every $H^i(X, F)$ is finite-dimensional, and $H^i(X, F(n)) = 0$ for all $i > 0$ once $n$ is large. For a smooth projective curve, $dim H^1(X, O) = g$.
:::

::: quiz
The four climbs are 3, −1, −1 and −1. Does the loop close?
- [x] Yes
- [ ] No
> They add up to zero.

A sphere has no holes for a loop to go round. How many independent failures for functions does it have?
- [x] None
- [ ] One
> Its genus is 0, so the number is 0.
:::

::: recap
Cohomology counts the independent reasons why local pieces fail to fit globally. Holes are the usual cause.
:::
