---
title: An equation is a shape
part: 1
blurb: One rule, tested on every point of the page, draws a circle.
---
Think of an equation as a bouncer at a door. Every point on a sheet of paper walks up and shows its two numbers: how far across it is, $x$, and how far up it is, $y$. The bouncer checks one rule. Points that pass get in. Points that fail stay out.

The crowd that gets in forms a {g:shape}. That is the starting idea of the whole subject.

Here is a rule: $x^2 + y^2 = 25$. In words: multiply the across number by itself, multiply the up number by itself, add them, and see if you get 25.

::: demo tester
Move the yellow point. Can you find several points that pass the test?
:::

The points that pass form a {g:circle}. Nobody told the equation about circles. The roundness was hiding inside it.

## Why this rule makes a circle

Walk 3 steps right and 4 steps up. Pythagoras tells us your straight-line distance $d$ from the start satisfies $d^2 = 3^2 + 4^2 = 25$, so you are exactly 5 steps away. The rule $x^2 + y^2 = 25$ is just saying "be 5 steps from the centre". All the places 5 steps from the centre make a circle.

## What counts as an equation here

We only allow adding, subtracting and multiplying. So $y = x^2$ and $x^3 + y^3 = 1$ are fine. Such an expression is called a {a:polynomial}. A shape drawn by polynomial equations is called an {g:algebraic variety}, or simply a variety.

**Algebraic geometry** studies these shapes. You can ask about the equation (that is algebra) or about the shape (that is geometry), and each side answers questions the other one finds hard.

::: precise
Given polynomials $f_1, …, f_r$ in $n$ variables, the variety $V(f_1, …, f_r)$ is the set of all points where every $f_i$ equals zero. We can always move everything to one side, so "$x^2 + y^2 = 25$" becomes "$x^2 + y^2 - 25 = 0$".
:::

::: quiz
Is the point 5 across, 0 up on the circle $x^2 + y^2 = 25$?
- [x] Yes
- [ ] No
> 5 × 5 is 25 and 0 × 0 is 0. Together they make 25.

What would $x^2 + y^2 = 100$ draw?
- [ ] A circle of radius 100
- [x] A circle of radius 10
- [ ] A square
> The rule compares the distance *squared* with 100, so the distance itself is 10.
:::

::: recap
An equation is a test. The points that pass the test form a shape. Algebraic geometry studies the two together.
:::
