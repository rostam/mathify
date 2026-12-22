---
title: The Riemann–Roch theorem
part: 5
blurb: How many functions can live on a shape with holes?
---
Imagine a drum skin. Its shape decides which notes it can play. In the same way, the shape of a {g:surface with holes} decides which {a:functions} can live on it.

A function here is a rule built from polynomials that gives a number at each point, like a temperature map.

## Why infinity must be allowed

On a closed surface, a function that is finite everywhere has to be constant: the same number at every point. Such functions are dull.

To get interesting ones, we allow the function to shoot up to infinity at a few chosen points. Those are called {a:poles}, like tent poles pushing up the canvas. The more poles you allow, the more freedom you have.

The question is how many *independent* functions you get for a given allowance of poles. Independent means that none of them is just a mixture of the others.

::: demo rr
Change the number of holes, then the number of poles.
:::

::: theorem The Riemann–Roch Theorem
On a smooth closed complex {g:curve} with $g$ holes, allowing $d$ poles gives {a:$d - g + 1$ independent functions}, plus a correction that is never negative. The correction is zero as soon as $d$ is bigger than $2g - 2$.
:::

## How to read it

- **The 1** is the constant function, which is always there.
- **Plus $d$**: each allowed pole offers one more function.
- **Minus $g$**: each hole takes one away. Holes put up obstacles, and functions have to satisfy a condition for each one.

On a sphere there are no holes, so $d$ poles give $d + 1$ functions. If all the poles are at infinity, those are just the polynomials up to degree $d$: 1, $x$, $x^2$ and so on.

Bernhard Riemann proved in 1857 that you get *at least* $d - g + 1$. His student Gustav Roch identified the correction in 1865. Both died young, Riemann at 39 and Roch at 26, in the same year.

## Why people love it

It connects two worlds. Holes are about stretchy shape. Functions are about algebra. One formula ties them together, and it does so without asking you to find a single function.

It is also a practical tool. It proves that every genus 1 curve with a marked point can be written as a cubic, and it is used to design codes that correct errors in transmitted data.

::: precise
For a divisor $D$ on a smooth projective curve of genus $g$ with canonical divisor $K$: $ℓ(D) - ℓ(K - D) = deg(D) - g + 1$. In higher dimensions this becomes the Hirzebruch–Riemann–Roch theorem, and then Grothendieck's version.
:::

::: quiz
On a doughnut ($g = 1$), you allow 3 poles. How many independent functions are there?
- [ ] 2
- [x] 3
- [ ] 4
> 3 − 1 + 1 = 3. The correction is zero, because 3 is bigger than 2 × 1 − 2 = 0.

What does an extra hole do, once you have plenty of poles?
- [x] Removes one independent function
- [ ] Adds one independent function
> The formula subtracts $g$.
:::

::: recap
Poles give freedom, holes take it away. Riemann–Roch keeps the exact accounts.
:::
