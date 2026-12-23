---
title: Through the middle
part: 19
blurb: Leaving the edges.
---
Who says that you must walk along the edges? You can also go **right through the middle**.

In 1979 Leonid Khachiyan showed that linear programming can always be solved quickly, even in the worst case. It made the front page of the New York Times. But his method was slow in practice. In 1984 Narendra Karmarkar found one that was fast as well.

The idea: imagine that the walls push you away. At first the push is strong, and you stand in {g:the middle}. Then you slowly make the push weaker. You glide along {g:a curved path} to the best corner.

::: demo px-inner
Make the push of the walls weaker. Where does the path lead?
:::

::: theorem Khachiyan's Theorem (1979)
Every {g:linear planning task} can be solved in a number of steps that is limited by a fixed power of {a:the number of digits} in the task.
:::

Did you notice the last words? The limit depends on **the digits**. If somebody writes the limits of the bakery with a thousand decimal places, these methods need more steps, although the task still has the same few lines. That is a blemish. A good method, one feels, should count **products and limits** and not digits.

::: precise
The central path consists of the maxima of $t c · x + Σ log(b_i − a_i x)$ for $t$ from 0 to infinity. Ellipsoid and interior point methods need a number of steps that grows with $L$, the length of the input in bits.
:::

::: quiz
What do the walls do in the new methods?
- [x] They push you towards the middle, less and less
- [ ] They show the way along the edges
> The path runs through the inside of the region.

What is the blemish of these methods?
- [x] Their work grows with the number of digits
- [ ] They do not find the best corner
> They find it, but the count of steps depends on how long the numbers are.
:::

::: recap
Methods that run through the middle solve every planning task quickly. But the number of their steps depends on the number of digits.
:::
