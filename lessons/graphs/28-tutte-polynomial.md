---
title: One polynomial to rule them all
part: 5
blurb: Trees, colourings, knots and magnets in a single formula.
---
Remove a line, or merge its ends. Many things about networks can be counted in this way: colourings, spanning trees, and much more. William Tutte asked in the 1940s: is there a *most general* quantity of this kind?

There is. It is a polynomial with two unknowns, $x$ and $y$.

::: demo tutte2
Pick a network. The table shows what different values of the same polynomial count.
:::

::: theorem The Tutte Polynomial
Every quantity that can be found by {a:removing and merging lines} according to fixed rules is a {a:special value} of the {a:Tutte polynomial}, apart from a simple factor.
:::

So whoever knows this one polynomial knows:

- how many {g:spanning trees} there are, for $x = 1$, $y = 1$;
- how many {g:sets of lines have no loop}, for $x = 2$, $y = 1$;
- how many ways there are to give {g:every line a direction without creating a round trip}, for $x = 2$, $y = 0$;
- the whole chromatic polynomial.

## Two unexpected guests

**Magnets.** Physicists describe iron by many tiny magnets on a network. Whether it becomes magnetic when it cools is decided by a formula that is the Tutte polynomial in disguise.

**Knots.** Draw a knot and make a network from the drawing.

::: theorem Thistlethwaite’s Theorem (1987)
For a knot whose strands go {g:alternately over and under}, the {a:Jones polynomial} is a special value of the {a:Tutte polynomial} of its network.
:::

With this, guesses about knots that were a hundred years old were finally proved. The [topology course](topology-11-knots.html) introduces knots.

There is a price for so much knowledge. For large networks, the polynomial is extremely hard to calculate, apart from a few special values.

::: precise
$T(G) = T(G - e) + T(G/e)$ if $e$ is neither a bridge nor a loop, and $T = x^by^l$ for $b$ bridges and $l$ loops. $P(G, k) = (-1)^{n-c}k^cT(G; 1 - k, 0)$, with $c$ components.
:::

::: quiz
What does the Tutte polynomial give for $x = 1$, $y = 1$, if the network is in one piece?
- [x] The number of spanning trees
- [ ] The number of dots
> The same number as Kirchhoff's determinant.

Why is there no quick way to calculate the whole polynomial?
- [ ] Nobody has tried
- [x] It contains the answers to very hard questions, such as how many colourings there are
> A quick method would solve all those as well.
:::

::: recap
The Tutte polynomial contains everything that can be counted by removing and merging lines. Even knots and magnets are among its values.
:::
