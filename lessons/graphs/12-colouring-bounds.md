---
title: Colours from notes
part: 2
blurb: Estimating how many colours you need, without colouring.
---
Give each dot a colour so that joined dots always differ. How few colours are enough? This is not a game. Exams that share a student need different times. Radio stations that are close together need different frequencies.

Finding the smallest number is extremely hard in general. But the spectrum gives limits from both sides.

::: demo colour
Compare the two limits with the true number.
:::

::: theorem Wilf’s Bound (1967)
The {g:number of colours} needed is {a:at most 1 plus the largest eigenvalue}.
:::

::: theorem Hoffman’s Bound (1970)
The {g:number of colours} needed is {a:at least 1 plus the largest eigenvalue divided by the size of the smallest}.
:::

The first says that colouring is never too hard. The second is the real surprise. It proves that you *cannot* manage with fewer. To show such a thing by trial, you would have to go through all colourings.

## Why Hoffman's bound is true

If few colours are enough, there are large groups of dots with no lines inside. A pattern that is constant on such groups, with well-chosen numbers, gives a very negative eigenvalue. So if the smallest eigenvalue is *not* very negative, the groups cannot be large, and you need many of them.

The same idea limits how many dots you can pick with no two joined. In a network of tasks that block each other, that is how many can be done at the same time.

::: precise
$1 - λ_1/λ_n ≤ χ(G) ≤ 1 + λ_1$. For a $d$-regular graph on $n$ vertices, an independent set has at most $n(-λ_n)/(d - λ_n)$ vertices.
:::

::: quiz
The largest eigenvalue is 3 and the smallest is −1. How many colours are needed at least?
- [ ] 3
- [x] 4
> 1 + 3/1 = 4.

What is special about Hoffman's bound?
- [x] It shows that fewer colours are impossible
- [ ] It gives you a colouring
> It proves a limit without looking at a single colouring.
:::

::: recap
The largest and the smallest note limit the number of colours from both sides. So algebra can prove that something is impossible.
:::
