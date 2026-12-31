---
title: The detour that helps
part: 4
blurb: Ordinary questions, answered by a walk through the plane.
---
How large is the area under the hill $1/(1 + x^2)$, from minus infinity to plus infinity? The question has nothing to do with $i$. Everything in it is ordinary.

Now make a detour. Walk along the line from far left to far right, and then come back in a {g:large half circle} through the plane.

::: demo ca-real
Let the half circle grow. Who contributes how much?
:::

The whole round trip is a closed loop. Inside it lies one pole, at $i$, with the residue $1/2i$ from the last lesson. So the round trip always gives $2πi$ times $1/2i$, and that is {a:$π$}, however large the half circle.

But far out the function is tiny, and the {g:arc} contributes less and less. In the end nothing remains of it. So the whole amount belongs to the line.

::: theorem A Real Sum from a Complex Detour
The {g:area under the hill} $1/(1 + x^2)$ is exactly {a:$π$}.
:::

You can also find this result with school methods. But try $cos x/(1 + x^2)$! Nobody finds an antiderivative there. With the detour it takes three lines, and the answer is {a:$π/e$}. Two famous numbers in one area.

## Sums of fractions

It works for sums too. Take a function that has a pole at every whole number. Then the residues form an endless sum. With a large loop around all of them one finds the result for which the young Leonhard Euler became famous in 1734:

$$1 + 1/4 + 1/9 + 1/16 + … = π^2/6$$

Physicists use such detours every day. How a particle gets from one place to another is worked out with an integral whose path passes the poles on a particular side. The choice of the side decides whether cause comes before effect.

::: precise
For rational $f$ without real poles and with the degree of the denominator at least two more than that of the numerator, the integral of $f$ over $ℝ$ is $2πi$ times the sum of the residues in the upper half plane. With a factor $e^{iax}$, $a > 0$, one less suffices (Jordan’s lemma).
:::

::: quiz
Why may one add the half circle?
- [x] Because its share vanishes when it grows
- [ ] Because it is short
> It even gets longer. But the function becomes small much faster.

What decides the value of the round trip?
- [ ] The radius
- [x] The poles inside
> As soon as the pole is inside, the size no longer matters.
:::

::: recap
Many ordinary integrals become easy if you close the path through the plane and count residues.
:::
