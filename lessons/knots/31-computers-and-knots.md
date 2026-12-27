---
title: Can a computer untie knots?
part: 6
blurb: From a theorem of 1961 to machines that notice patterns.
---
A drawing with a hundred crossings: is it a plain ring? Can a computer decide this *for certain*?

::: demo kt-guess
What is hidden behind this mess? Guess first, and then let the computer calculate.
:::

::: theorem Haken’s Theorem (1961)
There is a {a:method} that decides for {g:every drawing} in finite time whether it shows a {g:plain ring}.
:::

Wolfgang Haken, whom you may know from the four colour theorem, looked for a disc with the string as its edge. His point: if there is one, there is also one among finitely many simple candidates.

Is there also a *fast* method? The state of knowledge:

- **A “yes” can be checked quickly** (Hass, Lagarias and Pippenger, 1999). Someone shows you the disc.
- **A “no” can be checked quickly too** (Lackenby, 2016).
- In 2021 Marc Lackenby announced a method that is **nearly fast**. As far as we could find, it has not yet appeared in a journal.
- Whether there is a **really fast** one is open.

In practice computers usually untie even nasty drawings in moments. In December 2026, however, researchers published thousands of examples that are hard for two of the best programs.

## Machines that notice something

In 2021 mathematicians in Oxford and Sydney trained a neural network at DeepMind with millions of knots. It could predict one number, the *signature*, from data on the geometry. So there had to be a connection that nobody knew! The researchers asked the network which data it used, found the right formula, and then *proved* it. It connects two worlds, algebra and geometry.

Learning machines also help with the number from lesson 9. A program from 2024 plays the game of crossing changes, and with its help the unknotting numbers of 57,000 knots were determined.

::: precise
Unknot recognition is in NP (1999) and in co-NP (Lackenby, 2016; Kuperberg, 2011, under GRH). The announced running time is $n^{O(log n)}$. Computing the unlinking number is NP-hard. The theorem of 2021 (Davies, Juhász, Lackenby and Tomašev) bounds $|2σ(K) - slope(K)|$ by a constant times $vol(K) / inj(K)^3$.
:::

::: quiz
What did Haken prove?
- [x] A computer can decide for certain whether a drawing is a plain ring
- [ ] It is always quick
> Whether there is a really fast method is open.

What did the neural network contribute in 2021?
- [ ] A complete proof
- [x] The hint that there is a connection
> People then found the formula and proved it.
:::

::: recap
A computer can always decide whether a knot is a plain ring. How fast it can be done at best is not known.
:::
