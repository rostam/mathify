---
title: The most beautiful formula
part: 1
blurb: Why growing sideways leads round in a circle.
---
You know growth that feeds on itself: money with interest, or bacteria. The number $e$ = 2.718… belongs to it. After the time $t$ one coin has become {a:$e^t$} coins. At every moment it grows in the direction in which it already stands.

And what if something grows *at a right angle* to where it stands? Then it never gets longer. It is only pushed sideways, again and again. It goes {g:round in a circle}!

::: demo ca-euler
Each arrow is at a right angle to the one before. Where does the chain end?
:::

Growing at a right angle means: with the factor $i$. So $e^{it}$ must walk around the circle, and after the time $t$ it has covered the distance $t$.

::: theorem Euler’s Formula (1748)
{a:$e^{it}$} is the {g:point on the circle of radius 1 at the angle $t$}. In other words {a:$e^{it} = cos t + i sin t$}.
:::

A half turn has the length $π$ on this circle, and it ends at −1. This gives the formula that many call the most beautiful of all:

$$e^{iπ} + 1 = 0$$

It joins five numbers that come from quite different corners: 0 and 1 from counting, $π$ from the circle, $e$ from growth and $i$ from the page.

## The chain of arrows

How do you calculate $e$ to the power of something? With a sum that never ends:

$$e^z = 1 + z + z^2/2 + z^3/6 + z^4/24 + …$$

Each term is the last one times $z$, divided by 2, by 3, by 4 and so on. Put in $z = iπ$. The factor $i$ turns every arrow by a right angle against the one before. At first the arrows get longer, then quickly shorter. The chain curls up and lands at −1.

::: precise
$exp(z) = ∑ z^n/n!$ converges for all $z ∈ ℂ$, and $exp(z + w) = exp(z)exp(w)$. Splitting the series at $z = it$ into even and odd powers gives $cos t$ and $i sin t$. In particular $exp$ has the period $2πi$.
:::

::: quiz
Where is $e^{it}$ after a full round, at $t = 2π$?
- [x] Back at 1
- [ ] At −1
- [ ] At $e$
> After a full turn you are where you started. So $e^{2πi} = 1$.

Why does $e^{it}$ not grow longer?
- [ ] Because $t$ is small
- [x] Because it is always pushed at a right angle to its direction
> A push from the side changes the direction but not the length.
:::

::: recap
$e^{it}$ walks around the circle of radius 1. Halfway round it is at −1, and that is Euler’s formula.
:::
