---
title: The magic number 0.878
part: 5
blurb: A random cut through a ball.
---
In 1994 Michel Goemans and David Williamson had an idea. Do not divide the people into two teams at once. First give everybody a **direction**, an arrow on a {g:ball}. Friends should point in directions as opposite as possible. This softer task can be solved fast.

Then cut the ball in half with a random cut. Whoever is on one side joins team A, whoever is on the other joins team B.

::: demo px-halves
Change the angle between two friends. How good is the random cut?
:::

The larger the angle between two friends, the more likely the cut separates them. Now compare this chance with what the arrows promised. The ratio is worst at an angle of about 134 degrees. There it is **0.878**.

::: theorem The Goemans–Williamson Theorem (1994)
There is a fast method for {g:Max-Cut} that always reaches at least {a:87.8 per cent} of the best result.
:::

Such an odd number! Surely one could do better with more effort? In 2004 Khot, Kindler, Mossel and O'Donnell found the shocking answer. **If the Unique Games Conjecture is true, 0.878 is the limit.** No fast method can guarantee more. The strange number is a law of nature.

In 2008 Prasad Raghavendra showed the same for a huge family of tasks: the simple idea with arrows is always the best possible, if the conjecture is true.

::: precise
The constant is the minimum of $(θ/π) / ((1 - cos θ)/2)$ for $0 < θ ≤ π$, which is about 0.87856. The optimality uses the Majority is Stablest theorem of Mossel, O'Donnell and Oleszkiewicz.
:::

::: quiz
What do the arrows do?
- [x] They turn a hard yes or no choice into a soft geometric one
- [ ] They point to the best solution
> The soft task is easy. The random cut turns it back into teams.

What does the conjecture say about 0.878?
- [x] No fast method can guarantee more
- [ ] It can be improved with patience
> The limit is built into the problem.
:::

::: recap
Arrows on a ball and a random cut guarantee 87.8 per cent. If the conjecture is true, this is the best possible.
:::
