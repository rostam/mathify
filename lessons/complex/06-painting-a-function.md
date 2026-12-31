---
title: Painting a function
part: 2
blurb: Four dimensions on one coloured page.
---
A function takes a number and gives back a number. In school you draw it as a curve: across the number, upwards the value. But if both are points on a page, you would need two directions for the number and two more for the value. That makes four. Nobody can draw that.

But one can {g:paint} it. Give every direction a colour, and paint each point with the colour of its *value*.

::: demo ca-colour
Begin with $z$, which is the key. Then try the others.
:::

Here the colours have a special job, and only in these paintings: they show the {a:direction} of the value. Pink means a positive number, green a negative one. The {a:length} is shown by light. Dark means close to zero, white means huge. At each fine edge the length doubles.

::: theorem How to Read the Picture
At a {g:dark point} where the colours go round {a:$n$ times} there is an {a:$n$-fold zero}. At a {g:white point} where they go round {a:$n$ times backwards} there is an {a:$n$-fold pole}.
:::

A {a:pole} is a point where the value becomes infinite. Look at $z^2$: at 0 every colour appears twice. Doubling the angle, as in lesson 2, becomes visible.

Now count in $z^3 - 1$ the points where all colours meet. There are three, the corners of a regular triangle. That is lesson 4, seen from the air.

## What the paint reveals

With some practice you can read a formula from its picture as a doctor reads an X-ray. Where are the zeros, where the poles, where does something repeat? People who work with such functions really use these pictures. They became popular around 1990, when computers had learned colour.

But notice how orderly everything is. Between the special points the colours flow gently. This is no accident. The next lessons show that these functions are not allowed to do just anything.

::: precise
The picture shows $arg f(z)$ as hue and the fractional part of $log_2 |f(z)|$ as brightness (domain colouring, or an enhanced phase portrait). The phase alone determines a meromorphic function up to a positive constant factor.
:::

::: quiz
All colours meet at a dark point, and pink appears three times around it. What is there?
- [x] A threefold zero
- [ ] A pole
> Dark means close to 0, and the number of rounds tells how many times the zero counts.

Why not draw a curve as in school?
- [ ] It would be too long
- [x] One would need four dimensions
> Two for the number and two for the value.
:::

::: recap
Paint each point with the colour of its value. Zeros are dark, poles are white, and the colours circle around both.
:::
