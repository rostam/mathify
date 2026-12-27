---
title: Why cables always tangle
part: 6
blurb: Long strings knot themselves. That is a theorem.
---
You put headphones in your pocket, and when you take them out they are knotted. Bad luck? No, mathematics.

::: demo kt-random
Shake random chains. The longer they are, the more often they are knotted.
:::

The curve in the figure comes from our own calculation with thousands of random chains. With 20 links only a few percent are knotted, with 200 about half.

::: theorem Long Chains Knot (Sumners and Whittington, 1988)
The probability that a {g:random closed chain} is {g:knotted} approaches {a:100 percent} as it gets longer.
:::

The idea is simple. Somewhere in a long chain a small piece will by chance look like a tightly pulled trefoil. The probability for this at one place is tiny, but the same at each place. With enough places it is almost certain to happen. And once it has happened, nothing can repair it: knots do not cancel (lesson 5)!

In 2007 Dorian Raymer and Douglas Smith put string into a box and tumbled it, more than 3,000 times. They identified each knot by its Jones polynomial. They found 120 different knots. Below about half a metre hardly anything happened, and with longer strings about half of the attempts ended in a knot.

For long molecules the same is true. Artificial chains, DNA in viruses and the threads of proteins are subject to this law. A DNA thread two metres long is packed into every cell nucleus. If nothing were done about it, it would be a hopeless tangle.

::: precise
For self-avoiding polygons on the cubic lattice the unknot probability decays as $e^{-αn}$ (Sumners and Whittington, 1988; Pippenger, 1989); similar results hold for equilateral random polygons (Diao, 1995). The figure tests two values of the Alexander polynomial, so it may miss a few knots.
:::

::: quiz
Why does knottedness increase with length?
- [ ] Long strings are thinner
- [x] There are more places at which a small knot can arise by chance
> And knots that have arisen do not cancel each other.

How did Raymer and Smith recognize the knots?
- [x] By the Jones polynomial
- [ ] By their colour
> A computer calculated it from photos of the string.
:::

::: recap
A long random string is almost certainly knotted, because a knot can arise anywhere and never cancels.
:::
