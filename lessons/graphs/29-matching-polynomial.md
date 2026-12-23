---
title: Pairs, and polynomials with good manners
part: 5
blurb: How a formula from physics helped to build the best networks.
---
Form pairs along the lines, so that nobody is in two pairs. Such a set of pairs is called a {g:matching}. It could be dance partners, or two-atom molecules sitting on a crystal.

Count how many matchings there are with 0 pairs, 1 pair, 2 pairs and so on. Use these numbers, with alternating signs, as the coefficients of a polynomial: the {a:matching polynomial}.

::: demo match
Choose a network. The points on the line are the zeros of its matching polynomial.
:::

A polynomial can have complex zeros. This one never does.

::: theorem The Heilmann–Lieb Theorem (1972)
All zeros of a {a:matching polynomial} are {a:ordinary real numbers}. If no dot has more than $d$ lines, they lie {a:between $-2√(d - 1)$ and $2√(d - 1)$}.
:::

Ole Heilmann and Elliott Lieb were physicists. For them the theorem meant that a gas of pairs never freezes suddenly.

Look at the limit: it is the *same number* as for Ramanujan networks in lesson 26. That is no accident.

## A bridge to the best networks

For a tree, the matching polynomial has the eigenvalues as its zeros. For other networks there is a beautiful replacement. Put a plus or minus sign on each line by tossing coins, and calculate the polynomial of the signed table.

::: theorem The Godsil–Gutman Theorem (1981)
{a:Averaged over all choices of signs}, the polynomial of the {g:signed network} is the {a:matching polynomial}.
:::

So *on average* the zeros respect the limit. Marcus, Spielman and Srivastava showed in 2013 that at least one choice of signs is as good as the average. With polynomials, that is far from obvious! It works here because all the zeros are real and are interlaced, as in lesson 11. With such a choice one can double a Ramanujan network again and again.

::: precise
$μ(G, x) = ∑_k(-1)^km_kx^{n-2k}$, where $m_k$ is the number of matchings with $k$ edges. For a forest it equals the characteristic polynomial of $A$.
:::

::: quiz
How many matchings does a path with three dots have, counting the one with no pairs?
- [x] 3
- [ ] 4
> No pair, the left pair or the right pair. Both together would use the middle dot twice.

What do matchings have to do with Ramanujan networks?
- [x] The zeros of the matching polynomial obey the same limit
- [ ] Ramanujan networks have no matchings
> That is what the proof of 2013 uses.
:::

::: recap
The matching polynomial has only real zeros, within a well-known limit. That made it possible to build the best networks of every degree.
:::
