---
title: Who is below whom?
part: 5
blurb: Counting backwards along an order.
---
Not everything can be put in a row. 2 divides 6, and 3 divides 6, but between 2 and 3 there is no order. Such a collection, in which some things are below others and some are not comparable, is a {g:partial order}, or *poset* for short.

::: demo ac-moebius
The divisors of a number. The blue numbers follow one simple rule. Tap the points to discover it.
:::

The rule: the lowest point gets 1. After that, each point gets the number that makes {a:the sum of everything below it, including itself, zero}. These are the values of the {a:Möbius function}.

What is it for? Suppose you know for each point the *sum* of everything below it, but you want to know the single values. The Möbius function calculates this backwards.

::: theorem Möbius Inversion (Rota, 1964)
In every {g:partial order}, the {a:sums over everything below} determine the {a:single values}. You get them back by adding up the sums, each multiplied by a {a:Möbius number}.
:::

August Ferdinand Möbius did this for divisors in 1832. Gian-Carlo Rota saw in 1964 that it is not about numbers at all, but works in every order. His essay is considered the starting point of modern algebraic combinatorics.

An example you may know: how many people in a club speak neither French nor German? Take all of them, subtract those who speak French and those who speak German, and *add back* those who speak both, for they were subtracted twice. This plus and minus is the Möbius function on the order of {g:teams}.

And there is more to it: an order can be made into a *space*, with a triangle for every chain of three. Then the Möbius number is, up to a 1, the {a:Euler number} of this space. You can read about it in the [course on topology](algebraic-topology.html).

::: precise
$μ(x, x) = 1$ and $∑ μ(x, z) = 0$ over $x ≤ z ≤ y$ for $x < y$. If $g(y) = ∑ f(x)$ over $x ≤ y$, then $f(y) = ∑ μ(x, y)g(x)$. Philip Hall: $μ(x, y)$ is the reduced Euler characteristic of the order complex of the open interval $(x, y)$.
:::

::: quiz
What is the sum of the blue numbers below 12, including 12 itself?
- [x] 0
- [ ] 12
> That is just how the numbers are chosen, everywhere except at the lowest point.

In a club of 20, 9 speak French, 7 German and 3 both. How many speak neither?
- [x] 7
- [ ] 4
> 20 − 9 − 7 + 3 = 7.
:::

::: recap
In a partial order not everything can be compared. The Möbius function turns sums over everything below back into the single values.
:::
