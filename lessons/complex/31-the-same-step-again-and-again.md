---
title: The same step, again and again
part: 6
blurb: How the shortest formula makes the most complicated picture.
---
Choose a number $c$. Take a starting point, square it, and add $c$. Do the same with the result. And again. And again.

$$z^2 + c$$

Some starting points run away to infinity. Others stay for ever. Colour those that stay {g:pink}. What do you expect, a disc perhaps?

::: demo ca-julia
Pull the dot on the left. The picture on the right belongs to it.
:::

The edge between running away and staying is called the {g:Julia set}. Gaston Julia and Pierre Fatou studied it from 1917 on, without ever seeing one in full. There were no computers. Julia had been badly wounded in the First World War and wrote part of the work in hospital.

::: theorem Fatou and Julia
The {g:Julia set} of {a:$z^2 + c$} is either {g:in one piece} or {g:falls completely into dust}. It is decided by {a:one single point}: does 0 run away?
:::

Why 0? There the derivative of $z^2 + c$ is zero. If this point stays, everything holds together. If it escapes, everything breaks apart, and each piece again, without end.

Now mark on a map all the $c$ for which 0 stays. This is the {g:Mandelbrot set}, on the left of the figure. Benoît Mandelbrot saw it on printouts from 1980 on. It is a table of contents for all the Julia sets. If you look closely at its edge, the map there resembles the Julia set that belongs to that place.

## Is it properly connected?

Adrien Douady and John Hubbard proved in 1982 that the Mandelbrot set is in one piece. For this they built the Riemann map of its *outside*. But can one follow the edge without a break? This is their famous conjecture that the set is *locally connected*. In December 2026 a proof was announced, and a version for the computer has been checked in Lean. The written proof is still being reviewed. More in the last lesson.

::: precise
$J(f)$ is the boundary of the filled Julia set $K$, the set of points whose orbit stays bounded. $K$ is connected if and only if the critical orbit is bounded, and otherwise $K = J$ is a Cantor set. The boundary of the Mandelbrot set has Hausdorff dimension 2 (Shishikura, 1998).
:::

::: quiz
The point 0 runs away for a certain $c$. What does the Julia set look like?
- [ ] A circle
- [x] Like dust
> Without 0 nothing holds it together.

What does a point in the Mandelbrot set stand for?
- [x] For a number $c$ whose Julia set is in one piece
- [ ] For a starting point
> The left picture is a map of all $c$, the right one a map of all starting points.
:::

::: recap
Repeating $z^2 + c$ gives Julia sets, whole or in dust. The Mandelbrot set lists which $c$ leads to which.
:::
