---
title: Euler’s count on other surfaces
part: 3
blurb: The two becomes a zero, and it shows the holes.
---
Does dots − lines + regions = 2 also hold on the torus? Let us try.

::: demo tg-count
Choose a surface and a net on it. Calculate dots − lines + regions.
:::

On the ball it is always {a:2}, on the torus always {a:0}. With each further handle the number goes down by 2. With each crosscap it goes down by 1.

::: theorem The Euler–Poincaré Formula
If a {g:network} is drawn on a {g:ball with $g$ handles} so that {g:every region is a disc}, then {a:dots − lines + regions = $2 - 2g$}. With {a:$k$} crosscaps it is {a:$2 - k$}.
:::

The condition matters. A region has to be a {g:disc}, that is without holes. If you draw a small triangle on a torus, then outside it there is a region with a hole. Then the formula does not count correctly, because the network has not noticed the hole at all.

As before, the number of regions is fixed by the network and the surface. And as before a line limit follows: at most {a:$3n - 6 + 6g$} lines. Each handle gives you *six* more.

So you can calculate how many handles are needed *at least*. For seven dots, all joined, there are 21 lines. On paper 15 are allowed. Six are missing, so at least one handle is needed. And that one is enough, as we have seen.

::: precise
For a 2-cell embedding in a surface $Σ$: $V - E + F = χ(Σ)$. For simple graphs with $V ≥ 3$: $E ≤ 3V - 3χ(Σ)$. A minimum genus embedding of a connected graph is always 2-cell (Youngs, 1963).
:::

::: quiz
What is dots − lines + regions on a surface with two handles?
- [x] −2
- [ ] 4
> 2 − 2 × 2 = −2.

Why must every region be a disc?
- [ ] So that it can be coloured better
- [x] Otherwise the network has not caught all holes, and the count is wrong
> A small triangle on the torus knows nothing of the hole.
:::

::: recap
On a surface with $g$ handles the count gives $2 - 2g$. Each handle allows six more lines.
:::
