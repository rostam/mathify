---
title: Numbers without gaps
part: 2
blurb: Complex numbers, and why every equation suddenly has all its solutions.
---
We want to count where shapes meet. There is an annoying problem: sometimes solutions go missing.

$x^2 = 4$ has two solutions, 2 and −2. But $x^2 = -1$ seems to have none, because any ordinary number times itself is never negative.

Mathematicians did something bold. They invented a number that does the job, called it $i$, and declared that $i^2 = -1$.

## Is that allowed?

It has happened before. If you only know the counting numbers, "3 minus 5" has no answer, so people invented negative numbers. "1 divided by 2" had no answer, so people invented fractions. Each time a gap was filled, and each time the new numbers turned out to be useful.

Numbers built with $i$, like $3 + 2i$, are called {a:complex numbers}. You can picture them on a {g:flat page}: the ordinary part goes left and right, the $i$ part goes up and down. They are used every day in electronics and quantum physics.

::: demo roots
Slide the curve upwards. Watch the two solutions on the right as they meet and turn a corner.
:::

The solutions never vanish. They only leave the line we were looking at.

::: theorem The Fundamental Theorem of Algebra
An equation of degree $d$ in one letter has {a:exactly $d$ solutions}, if you allow complex numbers and count repeated solutions as often as they repeat.
:::

What is surprising is that we added just *one* new number to fix *one* equation, and every polynomial equation of every degree got fixed at the same time.

## Why it is true: a dog on a leash

Let $x$ walk once around an enormous circle. In a degree 3 equation the $x^3$ part then walks around zero three times. The smaller parts are like a dog on a short leash: they wander near their owner but cannot change how many times the pair goes around zero.

Now shrink the circle to a single point. A walk that stays at one spot goes around zero no times at all. To get from three loops to none, the path must at some moment pass *through* zero. That moment is a solution.

::: precise
Every non-constant polynomial with complex coefficients has a complex root. So it factors as $c(x - r_1)(x - r_2)…(x - r_d)$. We say the complex numbers are *algebraically closed*.
:::

::: quiz
How many complex solutions does $x^5 = 1$ have?
- [ ] 1
- [x] 5
- [ ] 10
> Degree 5, so 5. One is the ordinary number 1. All five sit at equal distances around a circle.

Why do we count repeated solutions?
- [x] So that the total always matches the degree
- [ ] Because they are easier to find
> In $(x - 2)^2 = 0$ two solutions have merged at 2. Counting it twice keeps the rule free of exceptions.
:::

::: recap
Complex numbers fill the gaps. With them, a degree $d$ equation always has $d$ solutions.
:::
