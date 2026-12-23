---
title: The triangle wins
part: 30
blurb: What was announced in 2026.
---
::: theorem The triangular grid is universally optimal (announced in 2026)
Among {g:all arrangements in the plane} with equally many points per area, the triangular grid has {a:the lowest energy}, for every push that is built from bell curves.
:::

So it beats not only other grids but every disorder as well.

::: demo px-helper
Change the width of the bell curve. The helper curve touches it at the places that matter.
:::

The figure shows the idea on a line. The helper curve lies {a:below} the bell curve everywhere. It touches it exactly at the distances that occur in {g:the best pattern}. For the pattern nothing is lost, and every other arrangement can only be worse.

In the plane the distances of the triangular grid are irregular, and no neat formula is known. The paper therefore builds the function from two blocks of 20 times 20 numbers, calculated with guaranteed limits for the errors, and an infinite rest that is shown to be small.

## Has it been checked?

The theorem has been checked by computer in Lean, and so has the helper function for coins. Two researchers who built on the results in December 2026 say that these have not yet been independently verified. We found no review by 23 December 2026.

## What is still open

- Are there other arrangements with exactly the same energy? The theorem does not list all the winners. A few points more or fewer do not change the average, for example.
- What is it like in space? No single pattern wins there. Even for simple forces nobody can prove that crystals must form.
- What are the densest packings in dimensions 4, 5, 6 and 7?

::: quiz
What does the helper curve have to do?
- [x] Lie below and touch at the right distances
- [ ] Lie above the bell curve everywhere
> So no arrangement can fall below the energy of the best pattern.

What does the theorem not say?
- [x] That the triangular grid is the only winner
- [ ] That the triangular grid is a winner
> There can be others with the same average energy.
:::

::: recap
According to a paper from 2026 the triangular grid is the best arrangement in the plane for every sensible push. Crystals in space remain a mystery.
:::
