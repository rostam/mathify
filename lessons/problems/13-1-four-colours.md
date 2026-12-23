---
title: Four colours
part: 13
blurb: Maps and networks.
---
How many colours does a map need if neighbouring countries must differ? In 1852 Francis Guthrie coloured the counties of England and noticed that **four were enough**.

::: demo px-map
Tap the countries to colour them. Can you do it with three colours?
:::

This little map needs four. The country in the middle touches all others, and the ring around it has five countries, which cannot take turns with two colours.

Mathematicians draw a dot for each country and a line between neighbours. Then a map becomes {g:a network}, and lines never cross. The question is now: how many {a:colours} do the dots need so that linked dots differ?

::: theorem The Four Colour Theorem (Appel and Haken, 1976)
Every {g:network that can be drawn without crossings} can be coloured with {a:4 colours}.
:::

It was the first famous theorem to be proved with the help of a computer, which went through nearly 2,000 cases. Many people did not like that. In 2005 Georges Gonthier checked the whole proof in a language for computer proofs.

But why four? What is it in a network that **forces** you to use many colours? That is the subject of this course.

::: precise
The chromatic number $χ(G)$ is the smallest number of colours for which adjacent vertices can always be given different colours. For planar graphs $χ(G) ≤ 4$.
:::

::: quiz
What are the dots of the network?
- [x] The countries
- [ ] The borders
> A line says that two countries are neighbours.

What was unusual about the proof of 1976?
- [x] A computer went through many cases
- [ ] It fitted on one page
> Nobody could check all the cases by hand.
:::

::: recap
Maps are networks without crossings, and they need at most four colours. The question is what forces a network to need many colours.
:::
