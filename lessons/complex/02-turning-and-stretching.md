---
title: Turning and stretching
part: 1
blurb: What multiplying really does, seen from above.
---
Adding complex numbers is easy: put one arrow at the end of the other. But what happens when you *multiply* two of them? The rule with brackets gives an answer, yet it does not show you anything. The figure does.

::: demo ca-multiply
Pull both yellow dots. Watch the lengths and the angles.
:::

Every number on the page has a {a:length}, its distance from zero. And it has an {a:angle}, measured from the direction of 1. When you multiply, the two go separate ways.

::: theorem Lengths Multiply, Angles Add
For the product of two {g:arrows} you {a:multiply the lengths} and {a:add the angles}.
:::

So multiplying by a number means two things at once: {g:turn} the whole page by its angle, and {g:stretch} it by its length. The number 2 only stretches. The number $i$ only turns. The number $1 + i$ does both: it turns by 45° and stretches by the factor $√2$.

## Why this is true

Look at the two triangles in the figure. The first has the corners 0, 1 and $a$. Multiply all three by $b$, and you get 0, $b$ and the product. Multiplying by $b$ treats every arrow in the same way, so the triangle keeps its form. It has only been turned and enlarged. So the angle of $a$ is added to the angle of $b$, and the length is multiplied.

## Why it is useful

Anyone who turns pictures on a screen needs this. To turn a point by 30°, multiply it by *one* number of length 1. And the addition formulas for sine and cosine, which many people had to learn by heart, are nothing but this rule written out.

The rule also explains why minus times minus is plus: twice a half turn is a full turn.

::: precise
With $|z| = √(x^2 + y^2)$ and $arg z$ defined up to multiples of $2π$: $|zw| = |z||w|$ and $arg(zw) = arg z + arg w$. The map $z ↦ bz$ is the real matrix with rows $(p, -q)$ and $(q, p)$ for $b = p + qi$.
:::

::: quiz
A number has length 2 and angle 90°. What is its square?
- [ ] Length 4, angle 90°
- [x] Length 4, angle 180°
- [ ] Length 2, angle 180°
> Length 2 · 2, angle 90° + 90°. The number is $2i$, and its square is −4.

What does multiplying by a number of length 1 do?
- [x] It only turns
- [ ] It only stretches
> Lengths are multiplied by 1, so they stay as they are.
:::

::: recap
Multiplying by a complex number turns and stretches the whole page. Lengths multiply and angles add.
:::
