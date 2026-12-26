---
title: Lines that must not cross
part: 1
blurb: A puzzle about dots and lines, and why some of them have no solution.
---
Draw five dots on a sheet of paper. Now join every dot to every other dot, so that no two lines cross. You may bend the lines as much as you like.

With three dots it is easy, with four it works too. With five nobody has ever done it.

::: demo tg-drag
Drag the dots until no lines cross. Which networks let you succeed?
:::

A collection of dots and lines is called a {g:network}. Mathematicians say *graph*. It only matters who is joined to whom, not where the dots are. If a network can be drawn on paper without crossings, it is called {g:planar}.

Topological graph theory asks: **what can be drawn where?** On a sheet of paper? On a ball? On the surface of a ring? And what does the surface have to do with the network?

::: theorem The question of the course
Every {g:network} can be drawn without crossings on *some* {g:surface}. {a:How many holes} does that surface need?
:::

That sounds like a game. But from it grew one of the most famous theorems of all, the four colour theorem, and one of the longest proofs ever written, more than 500 pages in twenty articles. Chips, maps and molecules raise the same question.

You will get to know the surfaces, colour maps on them, and see at the end what was found out in 2026.

::: precise
A graph is planar if it embeds in the plane: vertices become distinct points and edges become simple arcs that meet only at common ends. Every finite graph embeds in a closed orientable surface of large enough genus. The complete graph on $n$ vertices is $K_n$.
:::

::: quiz
What matters about a network?
- [ ] Where the dots lie
- [x] Which dots are joined
> The same network can be drawn in very many ways.

What does planar mean?
- [x] It can be drawn on paper without crossings
- [ ] All its lines are straight
> One good drawing is enough. A bad drawing proves nothing.
:::

::: recap
A network is planar if it has a drawing without crossings. Five dots that are all joined do not have one, as we will soon prove.
:::
