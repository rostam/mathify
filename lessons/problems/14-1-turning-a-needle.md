---
title: Turning a needle
part: 14
blurb: A question from 1917.
---
A needle of length 1 lies on the table. You want to turn it round until it points the other way. You may push it and turn it, but not lift it. **How little space do you need?**

The Japanese mathematician Sōichi Kakeya asked this in 1917. The first answer is a circle in which the needle turns about its middle. But it can be done with less.

::: demo px-needle
Choose a shape and turn the needle. It never leaves the coloured area.
:::

- **Circle:** area 0.785.
- **Triangle:** area 0.577. The needle turns in one corner, slides along a side and turns in the next corner.
- **Curved triangle:** area 0.393. Both ends slide along the curve, and the needle always touches it.

The curved triangle is called a {g:deltoid}. It looks perfect, and for years people believed that it was the best.

::: theorem Pál's Theorem (1921)
If the {g:shape} may have no dents, then the triangle with height 1 is the smallest. Its area is about {a:0.577}.
:::

The deltoid has dents and is smaller. So how far can one go if every shape is allowed? In the next lesson comes an answer that nobody had expected.

::: precise
Areas for a unit needle: disc $π/4$, equilateral triangle of height one $1/√3$, deltoid $π/8$. Gyula Pál proved that the triangle is optimal among convex sets.
:::

::: quiz
What must the needle do?
- [x] Turn until it has pointed in every direction
- [ ] Move along a line
> It may slide as well, but it must turn.

Which of the three shapes needs the least area?
- [x] The deltoid
- [ ] The circle
> The deltoid needs exactly half as much as the circle.
:::

::: recap
Kakeya asked for the smallest area in which a needle can be turned. The deltoid does it with half the area of the circle.
:::
