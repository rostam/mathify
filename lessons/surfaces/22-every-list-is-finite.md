---
title: Every list of culprits is finite
part: 5
blurb: Twenty articles, more than 500 pages, one sentence.
---
For paper there are two culprits. And for the torus? For the double torus? Could there be *infinitely many*?

First a game that shows the idea.

::: demo tg-corner
Tap a cell. It and everything above and to the right of it is forbidden. How long can you keep going?
:::

You may only choose a cell that is not yet forbidden. The board is endless in both directions. Nevertheless you *cannot* go on forever! After the first cell only a few columns and rows are left open, and in each of these you can only go down.

With networks "above and to the right" becomes "contains as a minor". Wagner is said to have suspected that the game always ends here too. Neil Robertson and Paul Seymour proved it, in a series of articles from 1983 to 2004.

::: theorem The Graph Minor Theorem (Robertson and Seymour)
In every {g:infinite list of networks} there are {a:two} of which {g:one is a minor of the other}.
:::

What does it bring? Take a surface and all networks that cannot be drawn on it, but only just: remove or shrink anything, and it works. None of these culprits contains another. By the theorem there are only {a:finitely many}.

So for *each* surface there is a finite list, as with Kuratowski. And the same holds for every property that is preserved when shrinking, even for those that no one has thought of yet!

::: precise
Finite graphs are well-quasi-ordered by the minor relation. Hence every minor-closed class is characterized by finitely many excluded minors. For a fixed $H$, containing $H$ as a minor can be tested in cubic time (Robertson and Seymour, 1995), and by now in almost linear time.
:::

::: quiz
Why does the game with the cells always end?
- [x] After the first move only finitely many columns and rows still have free cells, and in each you can only go down
- [ ] Because the board is finite
> The board is endless, and still the game stops.

What follows for the double torus?
- [ ] It has two culprits
- [x] Its list of culprits is finite
> How long the list is, the theorem does not say.
:::

::: recap
Among infinitely many networks one is always hidden in another. So for each surface there is a finite list of culprits.
:::
