---
title: The tin can
part: 16
blurb: When everybody is linked to everybody.
---
Now let us join **every dot to every other dot**. How few crossings are possible? The British artist Anthony Hill played with this question in the 1950s and found a beautiful drawing.

Take {g:a tin can}. Place half of the dots on the rim of the lid and half on the rim of the bottom. Join neighbours on the lid straight across the lid, and those on the bottom straight across the bottom. The remaining lines run **round the side**, each by the shortest way.

::: demo px-tin
Turn the can. Compare its crossings with those of a simple circle.
:::

You may flatten the can onto a sheet of paper. Punch a small hole in the bottom, stretch it and lay everything flat. The number of crossings stays the same.

::: theorem Hill's drawing
For {g:10 dots} the tin can needs only {a:60} crossings. In a circle with straight lines there are {a:210}.
:::

Hill and the mathematician Frank Harary suspected that the can is always the best. By computer that was shown for up to 14 dots. For more dots there was only an approximate answer: in 2019 it was known that nobody can save more than about 1.5 percent in the long run.

::: precise
The Harary–Hill conjecture: the crossing number of $K_n$ is one quarter of the product of $⌊n/2⌋$, $⌊(n−1)/2⌋$, $⌊(n−2)/2⌋$ and $⌊(n−3)/2⌋$. For $n = 5, …, 12$ this gives 1, 3, 9, 18, 36, 60, 100, 150.
:::

::: quiz
Where do the dots lie in Hill's drawing?
- [x] On the rims of the lid and the bottom
- [ ] All on one circle
> Then the lines can spread over lid, bottom and side.

What was unknown?
- [x] Whether there is a drawing with even fewer crossings
- [ ] How many crossings the can has
> One can count the crossings on the can exactly.
:::

::: recap
If all dots are joined to each other, a drawing on a tin can has few crossings. It was believed to be the best.
:::
