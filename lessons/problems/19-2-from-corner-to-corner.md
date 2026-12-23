---
title: From corner to corner
part: 19
blurb: Dantzig's walk.
---
In 1947 George Dantzig, who worked for the American air force, found a wonderfully simple method. **Start at any corner. If a neighbouring corner is better, go there. Repeat.** When no neighbour is better, you have arrived.

::: demo px-walk
Turn the direction of profit. How many steps does the walk need?
:::

Why do you never get stuck at a bad corner? Because the region has no dents. If all neighbours are worse, then everything else is worse too.

::: theorem The simplex method (Dantzig, 1947)
Whoever always goes along {g:an edge} to {a:a better corner} ends at {a:the best one}.
:::

The method became one of the most successful in history. In practice it needs surprisingly few steps, often only a few times as many as there are limits. For decades it ran on practically every computer that had to plan anything.

But a question remained: is it **always** fast? Or are there tasks for which the walk becomes endlessly long?

::: precise
Every local maximum of a linear function on a convex set is a global one. A pivot rule says which improving edge to take. With a rule against cycling, the method stops after finitely many steps.
:::

::: quiz
When does the walk end?
- [x] When no neighbouring corner is better
- [ ] When all corners have been visited
> Most corners are never visited, which is why it is so fast.

Why is the last corner really the best?
- [x] The region has no dents
- [ ] It lies highest in the picture
> In a region with dents one could get stuck.
:::

::: recap
The simplex method walks from corner to better corner. It ends at the best plan, and in practice it is very fast.
:::
