---
title: Seven points beat three colours
part: 1
blurb: A tiny drawing that proves something about the whole plane.
---
A triangle shows that two colours are too few. Can a small drawing beat three colours as well? Yes, and it has only seven points. Leo and Willy Moser published it in 1961.

::: demo px-spindle
Tap a point to change its colour. Can you remove every red line?
:::

## Why it cannot work with three

Glue two triangles with sides 1 together along one side. This makes a {g:diamond}. With three colours, both tips of the diamond must have **the same** colour, because each of them must avoid the same two colours in the middle.

Now take two such diamonds that share one tip. Turn them until the two far tips are exactly 1 apart. Each far tip has the colour of the shared tip. So the two far tips have the same colour, and yet they are 1 step apart. That is forbidden.

::: theorem The Moser spindle (1961)
Seven points of {g:the plane} are enough to show that {a:three colours} do not suffice. The plane needs at least four.
:::

This is the great trick of the subject. You never look at the infinite plane. You look for a **finite drawing** that cannot be coloured. If the drawing already fails, the plane fails too.

::: precise
A unit distance graph is a graph whose vertices are points of the plane and whose edges join points at distance 1. The Moser spindle is a unit distance graph with 7 vertices and 11 edges and chromatic number 4.
:::

::: quiz
Why must both tips of a diamond agree when there are three colours?
- [x] Each must avoid the two colours in the middle, so only one is left
- [ ] Because they are 1 step apart
> The tips are further apart than 1. What forces them is the pair in the middle.

What does a drawing that needs four colours say about the plane?
- [x] The plane needs at least four
- [ ] The plane needs exactly four
> The plane contains the drawing, and it may contain worse ones.
:::

::: recap
Seven points already need four colours. Finite drawings can prove something about the whole plane.
:::
