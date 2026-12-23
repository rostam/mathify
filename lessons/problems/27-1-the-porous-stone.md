---
title: The porous stone
part: 27
blurb: Does the water get through?
---
Put a porous stone into water. Does its centre get wet? In 1957 Simon Broadbent and John Hammersley, who were thinking about filters in gas masks, turned this into mathematics.

Imagine {g:a large grid}. Each cell is open with a certain {a:chance}, otherwise it is closed. For each cell one tosses a loaded coin. Water flows only through open cells that touch along a side.

::: demo px-soak
Change the chance. When does the water reach the bottom?
:::

At 50 percent the water hardly ever gets through. At 65 percent it nearly always does. In between something happens **suddenly**.

::: theorem More openings help
If {a:the chance for open cells} grows, then {g:the chance that the water gets through} can only grow as well.
:::

The model is called {g:percolation}. It is the simplest one in which many small coincidences create a large sudden change. The same happens when ice melts, when a fire leaps through a forest or when a disease becomes an epidemic.

::: precise
In site percolation each cell is open independently with probability $p$. In bond percolation one decides about the connections between neighbours. An open cluster is a maximal connected set of open cells.
:::

::: quiz
How is it decided which cells are open?
- [x] By chance, separately for each cell
- [ ] By the water
> The water then only follows the open cells.

What happens between 50 and 65 percent?
- [x] Suddenly the water gets through
- [ ] The water slowly evaporates
> This sudden change is the subject of the next lesson.
:::

::: recap
In percolation chance decides which cells are open. One asks whether there is a way through the whole grid.
:::
