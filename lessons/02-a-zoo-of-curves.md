---
title: A zoo of curves
part: 1
blurb: How one number, the degree, tells you how wild a curve can be.
---
Once you know that equations draw shapes, the natural thing to do is try lots of them.

::: demo zoo
Pick an equation and see what it draws.
:::

There is a pattern in the zoo. Simple equations give calm curves and longer ones give wilder curves. A single number measures this: the {a:degree}.

## Finding the degree

Look at each piece of the equation and count how many letters are multiplied together. The largest count is the degree.

- In $y = x$, each piece has one letter. Degree 1.
- In $xy = 1$, the biggest piece has two letters. Degree 2.
- In $y^2 = x^3$, the piece $x^3$ means $x$ times $x$ times $x$. Degree 3.
- In $x^2y^3$ there are two $x$ and three $y$. Degree 5.

## What the degree tells you

Degree 1 always gives a {g:straight line}. Degree 2 gives a small family that the ancient Greeks knew well: {g:circles}, {g:ellipses}, {g:parabolas} and {g:hyperbolas}. The Greeks found them by slicing a cone, so they are called *conics*.

At degree 3 the world opens up. Isaac Newton tried to list every type of cubic curve and found 72 of them. He missed six.

::: theorem A line cannot cross a curve too often
A straight line meets a {g:curve} of degree $d$ in at most $d$ points, unless the line is part of the curve.
:::

## Why it is true

On a line, $y$ can be rewritten in terms of $x$. For example, on the line $y = 2x$ you can replace every $y$ by $2x$. The curve's equation then has only one letter left, and its degree is still at most $d$. A one-letter equation of degree $d$ has at most $d$ solutions, so there are at most $d$ meeting points.

So you can sometimes read a curve's degree by looking. If a line cuts a curve in 4 places, its degree must be at least 4.

::: quiz
What is the degree of $x^2y + y = 7$?
- [ ] 2
- [x] 3
- [ ] 7
> The piece $x^2y$ is $x$ times $x$ times $y$: three letters.

You draw a wiggly curve and find a line that cuts it 5 times. What do you know?
- [x] Its degree is at least 5
- [ ] Its degree is exactly 5
- [ ] Its degree is at most 5
> A line cannot meet a curve of degree 4 or less that many times. Another line might cut it even more often, so the degree could be higher.
:::

::: recap
The degree is the size of the biggest piece of an equation. It limits how complicated the curve can be.
:::
