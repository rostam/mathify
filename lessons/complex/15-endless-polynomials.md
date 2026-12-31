---
title: Endless polynomials
part: 3
blurb: A riddle on the line that is solved in the plane.
---
Polynomials are the simplest functions: you only need to add and multiply. Your calculator can do no more than that. How then does it find $e^2$ or the sine of 1? With a polynomial that is long enough.

::: demo ca-series
Take more and more powers. How far does the polynomial agree with the function?
:::

::: theorem Taylor’s Theorem for Holomorphic Functions
Around every point a {a:holomorphic function} is an {a:endless polynomial}. It holds in the {g:largest circle} that contains {g:no gap}.
:::

It follows from the last lesson. Write the simple fraction $1/(z - a)$ as an endless sum, and the integral formula falls apart into powers.

## The riddle

Look at $1/(1 + x^2)$ on the ordinary line. It is a gentle hill without corners or gaps, for all $x$ from minus infinity to plus infinity. Its series is as simple as can be:

$$1 - x^2 + x^4 - x^6 + …$$

But it only works between −1 and 1. Beyond that the sum explodes. Why? On the line there is nothing at 1 that could disturb it!

Now look from above, at the page. At $i$ and at $-i$ the bottom of the fraction is zero. There sit two {a:poles}. They have the distance 1 from the middle. The circle grows until it hits them, and there it stops. On the line we only saw the shadow of a wall that stands somewhere else.

This is what the mathematician Jacques Hadamard is said to have meant: the shortest way between two truths about ordinary numbers often leads through the complex plane.

::: precise
If $f$ is holomorphic in $|z - a| < R$, then $f(z) = ∑ c_n (z - a)^n$ there, with $c_n = f^{(n)}(a)/n!$. The radius of convergence is the distance from $a$ to the nearest singularity, and $1/R = limsup |c_n|^{1/n}$ (Cauchy and Hadamard).
:::

::: quiz
A function has poles at 3 and at $2i$. How far does its series around 0 reach?
- [x] To distance 2
- [ ] To distance 3
- [ ] For ever
> The nearest pole counts. The point $2i$ is only 2 away.

Why does the series of $e^z$ work everywhere?
- [ ] Because $e$ is a special number
- [x] Because the function has no gap anywhere
> There is nothing on which the circle could get caught.
:::

::: recap
Every holomorphic function is locally an endless polynomial. It holds up to the nearest trouble spot, even if that is not on the line.
:::
