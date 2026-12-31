---
title: What nobody knows yet
part: 6
blurb: Open questions, what fell in 2026, and where to read more.
---
For our farewell, back to something simple. Take a polynomial whose zeros all lie in a disc of radius 1. Where are the zeros of its *derivative*? Carl Friedrich Gauss and Félix Lucas knew: {g:inside the outline} of the zeros, never outside.

::: demo ca-sendov
Pull the pink dots. How far can a pink one get from the nearest blue one?
:::

In 1958 Blagovest Sendov suspected that it is never more than 1. For more than sixty years only special cases were known. Terence Tao proved it in 2020 for all polynomials of very high degree. In August 2026 Lech Mazur published a proof found with an AI model. Tao checked it, simplified it and explained it to others.

::: theorem Sendov’s Theorem (2026)
If all {g:zeros of a polynomial} lie in a {g:disc of radius 1}, then from each of them a {a:zero of the derivative} is {a:at most 1} away.
:::

## Still open

This list gives the state on **31 December 2026**. In this field much is moving, so look for news before you rely on it.

- **Bloch’s constant.** Every holomorphic function on the disc with derivative 1 in the middle covers *some* disc without folds. How large is it at least? The number is known to lie between about 0.45 and 0.472. In 1937 Lars Ahlfors and Helmut Grunsky named a value that most people then took to be the right one. In October 2026 a paper reported that the guess is too large, by about a billionth. So now nobody even has a guess.
- **Landau’s constant.** The same question if folds are allowed. It is open too.
- **Smale’s constant.** In 1981 Stephen Smale compared the slope of a polynomial at a point with slopes of lines to its passes. He proved a bound of 4 and asked whether 1 is the truth. In October 2026 it was shown that it is not: the number is above 1.1018. Where between that and 4 it lies, nobody knows.
- **The area of the Mandelbrot set.** Computers measure about 1.5066. Is there a formula for this number? None is known.

## What was announced in 2026

- **Brennan’s conjecture** says how strongly the map from lesson 25 can distort near a frayed edge. OpenAI announced a proof in autumn. Four experts, among them the Fields medallist Stanislav Smirnov, checked it and found a much shorter one.
- **The Mandelbrot set is locally connected** (lesson 31). A proof was announced in December, and a version in Lean passed the computer check on 25 December. The written proof is being reviewed.
- **Krzyż’s conjecture** limits the coefficients of functions that stay in the disc and are never zero. A proof with much AI involvement has been reported, together with a computer check. We have found no review.
- **The Riemann hypothesis** (lesson 29). See the [short course](riemann-hypothesis.html).

## What you can take with you

- **Leave the line.** Many riddles on the line are solved one step beside it.
- **Look for the trouble spots.** A few points often decide everything.
- **Trust the edge.** It knows what is inside.

::: theorem The idea of the whole course
Demand only that {g:every tiny piece is turned and enlarged}. Then {a:one small piece} determines {a:the whole function}.
:::

## Where to read next

In rising order of difficulty:

- *Visual Complex Analysis* by Tristan Needham. Everything in pictures. The best next step after this course.
- *Visual Complex Functions* by Elias Wegert. All about the colour paintings.
- *A First Course in Complex Analysis* by Matthias Beck, Gerald Marchesi, Dennis Pixton and Lucas Sabalka. A free textbook.
- *Complex Analysis* by Elias Stein and Rami Shakarchi. Clear, and with the way to the primes.
- *Complex Analysis* by Lars Ahlfors. The classic, by one of the first two Fields medallists.
- *Introduction to Circle Packing* by Kenneth Stephenson. More about lesson 27.

::: quiz
Where do the zeros of the derivative lie?
- [x] Inside the outline of the zeros
- [ ] Always in the middle
> It is the theorem of Gauss and Lucas.

What happened to the guess about Bloch’s constant?
- [ ] It was proved
- [x] A paper reported that it is slightly too large
> Only by about a billionth, but wrong is wrong.
:::

::: recap
Several famous conjectures fell in 2026. How large the constants of Bloch, Landau and Smale are is still unknown.
:::
