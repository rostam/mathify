---
title: Poincaré's question
part: 10
blurb: How do you recognise a sphere?
---
In 1904 Henri Poincaré asked: how can you tell that a shape is a sphere, if you can only explore it from the inside?

His suggestion: lay a loop of string and pull it tight. On a sphere every loop shrinks to a point. On a ring, a loop round the hole gets stuck. In higher dimensions you test not only with loops but also with ball surfaces. Is that enough?

::: theorem The Poincaré conjecture, for rubber
A closed shape in which {g:every loop and every smaller sphere} can be pulled together is {a:the same as a sphere}, if kinks are allowed.
:::

It has been proved in every dimension, but in a strange order.

- **1961**, dimension 5 and higher: Stephen Smale.
- **1982**, dimension 4: Michael Freedman.
- **2003**, dimension 3: Grigori Perelman, who declined the million dollars.

And now the finer question: is it also **smoothly** the same? Here the answer depends on the dimension in a wild way.

::: demo px-spheres
Go through the dimensions. How many smoothly different spheres are there?
:::

In dimension 7 there are 28. In dimension 12 there is only one. By now the numbers are known for many dimensions. Only for **four** nobody knew anything at all, not even whether there is more than one. This was the last open case of Poincaré's question.

::: precise
The numbers are the orders of the groups of oriented homotopy spheres of Kervaire and Milnor (1963). In dimension 4 the smooth question is equivalent to asking whether every homotopy 4-sphere is diffeomorphic to $S^4$.
:::

::: quiz
How do you recognise a sphere from the inside?
- [x] All loops and smaller spheres can be pulled together
- [ ] It is round
> For rubber, roundness means nothing.

Which case stayed open the longest?
- [x] The smooth question in dimension 4
- [ ] Dimension 3
> Perelman settled dimension 3 in 2003.
:::

::: recap
A sphere can be recognised by pulling loops together, if kinks are allowed. Whether it is smoothly the ordinary one depends on the dimension. For four that was unknown.
:::
