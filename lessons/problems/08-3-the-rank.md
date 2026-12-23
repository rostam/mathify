---
title: The rank
part: 8
blurb: One number says how rich a curve is.
---
How many **independent** starting points does a curve need? This number is called the {a:rank}.

- **Rank 0**: only finitely many points with fractions.
- **Rank 1**: one starting point gives infinitely many.
- **Rank 2 or more**: several independent directions, many more points.

It helps with a question that is over a thousand years old. **Which whole numbers are the area of a right-angled triangle whose sides are all fractions?** The number 6 is one: the triangle 3, 4, 5 has the area 6. What about 5? Or 7? Or 1?

::: demo px-triangles
Choose an area. Is there a triangle with fractions as sides?
:::

For each number $n$ there is an elliptic curve, $y^2 = x^3 - n^2 x$. The triangle exists exactly when this curve has a rank **larger than 0**. For 1, 2 and 3 the rank is 0. Fermat himself proved the case of 1.

::: theorem Triangles and curves
A right-angled {g:triangle} with fractions as sides and area $n$ exists exactly when the curve {g:$y^2 = x^3 - n^2 x$} has {a:rank at least 1}.
:::

But how do you find the rank? You can search for points. If you find some, good. If you find none, you never know whether you simply have not searched long enough. For $n = 157$ the simplest triangle has sides with more than twenty digits.

::: precise
Numbers $n$ of this kind are called congruent numbers. The curve with the highest known rank was found by Noam Elkies and Zev Klagsbrun in 2024. Its rank is at least 29.
:::

::: quiz
What does rank 0 mean?
- [x] The curve has only finitely many points with fractions
- [ ] The curve has no points
> A few may be there, but adding does not lead to new ones.

Why is it hard to determine the rank by searching?
- [x] If you find nothing, that proves nothing
- [ ] Curves are hard to draw
> The first point may have fractions with many digits.
:::

::: recap
The rank counts the independent starting points. It decides whether there are finitely or infinitely many solutions.
:::
