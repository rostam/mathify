---
title: The edge knows everything
part: 3
blurb: If you know the rim, you know the inside.
---
Someone tells you the values of a function on the rim of a disc. Only on the rim. What do you know about the inside? For an ordinary function nothing at all. For a holomorphic one: *everything*.

::: demo ca-edge
Pull the white dot. The calculation only uses the values on the edge.
:::

::: theorem Cauchy’s Integral Formula (1831)
A holomorphic function is known {g:everywhere inside a circle} as soon as you know its {a:values on the circle}. The value inside is an {a:average of the values on the edge}, and near points count more.
:::

In the middle all edge points count the same. So the value at the centre is simply the average over the circle.

## Why it is true

You want the value at the point $a$. Divide the function by $z - a$ and add up around the circle. By Cauchy’s theorem you may shrink the circle around $a$ as much as you like, without changing the sum. When it is tiny, the function has practically the same value everywhere on it, namely $f(a)$. What remains is the integral of $1/(z - a)$, and that is {a:$2πi$}. So the sum is $2πi$ times $f(a)$.

$$f(a) = (1/2πi) ∮ f(z)/(z - a) dz$$

## What follows from it

This formula is an explosion of consequences. The letter $a$ appears in it only in a simple fraction. So you can take the derivative of the right side as often as you wish.

::: theorem Once Means Always
If a function has {a:one} complex derivative everywhere, then it has {a:infinitely many}.
:::

In school that is quite different. There a function can have a first derivative, but no second. Here it cannot happen. Whoever passes the small test from lesson 7 is at once perfectly smooth.

::: precise
For $f$ holomorphic near the closed disc bounded by $C$ and $a$ inside: $f^{(n)}(a) = (n!/2πi) ∮_C f(z)/(z - a)^{n+1} dz$. This gives Cauchy’s estimates $|f^{(n)}(a)| ≤ n! M/r^n$ if $|f| ≤ M$ on the circle of radius $r$ about $a$.
:::

::: quiz
What is the value of a holomorphic function at the centre of a circle?
- [ ] The largest value on the circle
- [x] The average of the values on the circle
> At the centre all points of the edge are equally far away and count the same.

How many derivatives does a holomorphic function have?
- [ ] At least one
- [x] As many as you like
> The first gives all the others.
:::

::: recap
The values on a circle determine the function inside. From this it follows that holomorphic functions can be differentiated as often as you like.
:::
