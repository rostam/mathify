---
title: The factorial of a half
part: 6
blurb: How a function for counting became a landscape.
---
Four books can be arranged in 4 · 3 · 2 · 1 = 24 ways. One writes 4! and calls it the factorial. And what is the factorial of $½$? As a question about books it is nonsense. As a question about functions it is excellent.

In 1729 Leonhard Euler looked for a smooth curve through the points of the factorials. He found it as the area under a curve, from 0 to infinity:

$$Γ(s) = ∫ x^{s-1} e^{-x} dx$$

For whole numbers, {a:$Γ(n)$} is the factorial of $n - 1$. The shift by one is a historical accident that has annoyed people ever since.

::: demo ca-gamma
Set the slider to 0.5. Then go to the left of zero.
:::

::: theorem The Gamma Function
There is {a:one function $Γ$} with {a:$Γ(s + 1) = s Γ(s)$} that passes through all {g:factorials} and lives {g:on the whole plane}, with poles only at {a:0, −1, −2, …}
:::

The area only makes sense for $s$ to the right of zero. But the rule $Γ(s) = Γ(s + 1)/s$ carries it one step to the left, then another, and so on. This is analytic continuation as in lesson 18. Dividing by $s$ creates the poles. On the front page of the course you see the result: a landscape with a row of chimneys.

And $Γ(½)$? It is the {a:root of $π$}. A circle is hiding in the factorials! The reason is the bell curve, whose area has the same value.

## Where one meets it

In statistics $Γ$ is in almost every formula, for instance when a small sample is judged. In physics it helps to handle sums that become infinite. And it tells how large a ball is in 5 or in 100 dimensions.

Is it the *only* smooth curve through the factorials? No, one could add waves between the points. But it is the only sensible one: Harald Bohr and Johannes Mollerup showed this in 1922, and Helmut Wielandt found in 1939 a wonderfully short condition in the plane.

::: precise
$Γ(s)Γ(1 - s) = π/sin πs$, and $1/Γ$ is entire. Wielandt: if $F$ is holomorphic on $Re s > 0$ with $F(s + 1) = sF(s)$ and bounded on the strip $1 ≤ Re s < 2$, then $F(s) = F(1)Γ(s)$.
:::

::: quiz
What is $Γ(5)$?
- [ ] 120
- [x] 24
> It is the factorial of 4, one less than you would think.

How does the function get to the left of zero?
- [ ] By calculating the area there
- [x] By its own rule, step by step
> $Γ(s) = Γ(s + 1)/s$ carries it further to the left each time.
:::

::: recap
The gamma function continues the factorials to the whole plane. It has poles at 0, −1, −2 and so on, and $Γ(½)$ is the root of $π$.
:::
