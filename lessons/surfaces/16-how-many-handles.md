---
title: How many handles does it need?
part: 3
blurb: The genus of a network, and a formula that rounds up.
---
Every network can be drawn on some surface: for each crossing build a bridge, and a bridge is a handle. The *smallest* number of handles that is enough is called the {a:genus} of the network.

::: demo tg-genus
Choose the network and its size. How many handles does it need?
:::

Euler tells us how many are needed at least. If all $n$ dots are joined, there are $n(n - 1)/2$ lines. Each handle allows only six extra ones. After a little calculation you get $(n - 3)(n - 4)/12$. If this is not a whole number, you have to round up.

::: theorem The genus of the complete networks (Ringel and Youngs, 1968)
To join {a:$n$} dots {g:all with each other} without crossings, you need exactly {a:$(n - 3)(n - 4)/12$} handles, {a:rounded up} ($n$ at least 3).
:::

That you need at least so many is easy. That so many are *enough* is hard. You must really give a drawing for *every* $n$. It took 78 years to do that. Part 4 tells the story.

For houses and wells there is a similar formula: with $m$ houses and $n$ wells you need $(m - 2)(n - 2)/4$ handles, rounded up. Gerhard Ringel proved that in 1965.

For most other networks we know no formula. And as lesson 15 told, even computers have great trouble.

::: precise
$γ(K_n) = ⌈(n - 3)(n - 4)/12⌉$ for $n ≥ 3$, $γ(K_{m,n}) = ⌈(m - 2)(n - 2)/4⌉$ for $m, n ≥ 2$. The genus is additive over blocks (Battle, Harary, Kodama and Youngs, 1962).
:::

::: quiz
How many handles do you need for 8 dots that are all joined?
- [x] 2
- [ ] 1
> 5 × 4 / 12 is about 1.67, rounded up to 2.

What is the hard part of the theorem?
- [ ] To show that fewer handles are not enough
- [x] To give a drawing with so few handles for every number of dots
> The lower limit follows from Euler’s count.
:::

::: recap
The genus of a network is the smallest number of handles it needs. If all $n$ dots are joined, it is $(n - 3)(n - 4)/12$, rounded up.
:::
