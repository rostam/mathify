---
title: Under the microscope
part: 2
blurb: The small demand from which everything else follows.
---
Take a map and enlarge a tiny piece of it more and more. In the end every smooth map looks simple: squares have become slanted boxes. But *which* boxes? For a function of a complex number we demand something strict.

::: demo ca-zoom
Zoom in for each function. When does the letter F keep its form?
:::

With $z^2$ the letter ends up {g:only turned and enlarged}. Turning and enlarging, that is precisely what multiplying by a number does (lesson 2)! This number is called the {a:derivative}. For $z^2$ it is $2z$, just as in school.

With the mirror it is different. The letter is reversed, and no turn in the world repairs that. And if you stretch only sideways, squares become rectangles. Those functions have *no* complex derivative.

::: theorem What Holomorphic Means
A function is called *holomorphic* if {g:every tiny piece} is only {g:turned and enlarged}, that is, {a:multiplied by one complex number}, its derivative.
:::

It sounds like a small demand. In school almost every function has a derivative. Here most functions fail. But whoever passes this test gets rewarded with a list of properties that seems too good to be true. That list is the rest of this course.

## The test with two numbers

You need not zoom in every time. Go a tiny step to the right and look at how the value changes. Then take a step up. The second change must be the first, {a:turned by a quarter}. This is because $i$ times a step to the right is a step up. The two equations that say so are named after Augustin-Louis Cauchy and Bernhard Riemann. Jean d’Alembert had already met them in 1752, while thinking about flowing water. That is no coincidence, as lesson 24 will show.

::: precise
$f = u + iv$ is complex differentiable at $z$ if $lim (f(z + h) - f(z))/h$ exists for complex $h → 0$. For real differentiable $f$ this holds exactly if $u_x = v_y$ and $u_y = -v_x$. The Jacobian is then a rotation times a scaling.
:::

::: quiz
Why does the mirror image have no complex derivative?
- [ ] It has a corner
- [x] It reverses, and multiplying only turns and stretches
> The mirror is perfectly smooth. But it is the wrong kind of map.

What is the derivative at a point where a tiny letter is turned by 90° and doubled in size?
- [ ] 2
- [x] $2i$
> Length 2 for the size and angle 90° for the turn.
:::

::: recap
Holomorphic functions turn and enlarge tiny pieces, and nothing else. The number that does this is the derivative.
:::
