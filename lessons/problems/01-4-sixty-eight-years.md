---
title: Then came an amateur
part: 1
blurb: How four colours fell in 2018.
---
For 68 years nobody could improve either side. Then, in April 2018, **Aubrey de Grey** posted a proof that four colours are not enough. He is known for his research on ageing, and mathematics was his hobby.

His idea was the one from lesson 2, only larger. Start with a small {g:drawing}. Make copies, turn and shift them, and lay them over each other so that many new pairs are 1 apart. Every copy adds rules. In the end he had a drawing with **1,581 points** that no computer can colour with four colours.

::: demo px-needed
Choose a drawing. The computer finds the fewest colours that work.
:::

The drawings in the figure stay at four. To reach five you need hundreds of points, and that is why it took so long.

::: theorem De Grey's Theorem (2018)
There is a finite {g:drawing} with lines of length 1 that needs {a:5 colours}. So the plane needs at least five.
:::

People then worked together on the internet to make the drawing smaller. Marijn Heule used programs that solve logic puzzles, the kind you meet in [the course on hard puzzles](@4.1). By 2020 Jaan Parts was down to 509 points.

So the answer was now **5, 6 or 7**.

::: precise
Heule's graphs with 553 vertices were found by extracting small unsatisfiable cores with a SAT solver. The smallest published graph by Parts has 509 vertices.
:::

::: quiz
How did de Grey make his drawing?
- [x] By laying many turned copies over each other
- [ ] By painting a honeycomb
> Every new pair at distance 1 adds a rule, until four colours no longer work.

What was known after 2018?
- [x] 5, 6 or 7
- [ ] Exactly 5
> Five was now the lower limit. The honeycomb still gave the upper one.
:::

::: recap
In 2018 a drawing with 1,581 points showed that four colours are too few. It was built from many copies of small drawings.
:::
