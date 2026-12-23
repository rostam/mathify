---
title: Evenly spaced numbers
part: 2
blurb: A game you must lose at nine.
---
Look at the numbers 3, 7, 11. Each is 4 more than the one before. Numbers with equal steps are called an **arithmetic progression**, or simply an {g:evenly spaced run}.

Here is a game. Paint the numbers 1, 2, 3 and so on with two colours. You lose as soon as three evenly spaced numbers have the same colour. How far can you get?

::: demo px-game
Tap the numbers to repaint them. The computer counts all colourings that survive.
:::

You can get to 8. At 9 everybody loses, whatever they do. There are 512 ways to paint nine numbers, and not one survives.

This is no accident of small numbers. Bartel van der Waerden proved in 1927 that the same thing happens for runs of any length and any number of colours.

::: theorem Van der Waerden's Theorem (1927)
Paint the whole numbers with finitely many {a:colours}. Then there are {g:evenly spaced runs} of one colour, as long as you like.
:::

The message is surprising. **Complete disorder is impossible.** However you mix the colours, order appears somewhere.

::: precise
For all $r$ and $k$ there is a number $W(r, k)$ such that every colouring of $1, …, W(r, k)$ with $r$ colours has a progression of length $k$ in one colour. $W(2, 3) = 9$.
:::

::: quiz
Which of these is an evenly spaced run?
- [x] 5, 11, 17
- [ ] 1, 2, 4
> The steps are 6 and 6. In the other one they are 1 and 2.

What does the theorem say?
- [x] Every colouring contains long runs of one colour
- [ ] Some clever colouring avoids them
> You can only delay it.
:::

::: recap
Evenly spaced runs cannot be avoided. With two colours, three in a row appear by the number 9.
:::
