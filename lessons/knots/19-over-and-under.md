---
title: Over, under, over, under
part: 4
blurb: Conjectures a hundred years old fell within months.
---
In many knots the string runs above and below in turn. Such drawings are called {g:alternating}. Tait worked with them in the 1870s and noticed that they behave especially well. He wrote down some rules, but could not prove them.

::: demo kt-alternating
Count the loops for “all A” and “all B”. Then change a crossing and see what happens.
:::

::: theorem Tait’s Conjecture on Crossings (proved in 1987)
If a drawing is {g:alternating} and has no superfluous crossings, then the knot {a:cannot be drawn with fewer crossings}.
:::

For a hundred years nobody could show this. Then the Jones polynomial came, and three mathematicians proved it independently: Louis Kauffman, Kunio Murasugi and Morwen Thistlethwaite.

The proof fits into this figure. Colour the areas of the drawing like a chessboard. In an alternating drawing the cut “all A” leaves the edges of all *white* areas, and the cut “all B” the edges of all *black* ones. Together that is every area, so by Euler’s formula {a:crossings + 2} loops. From this it follows that the Jones polynomial spans exactly as many exponents as there are crossings. In every other drawing the span is *at most* the number of crossings. So no drawing can have fewer.

A knot where crossings are superfluous can be recognized quickly: there is a crossing at which one half of the drawing can simply be flipped over.

Tait also claimed that two such drawings of the same knot differ only by a certain simple flip, the *flype*. William Menasco and Thistlethwaite proved that in 1991.

::: precise
A reduced alternating diagram with $c$ crossings has span $V = c$; in general span $V ≤ c$, with strict inequality for prime non-alternating diagrams. For adequate diagrams there are related results. The writhe of a reduced alternating diagram is an invariant.
:::

::: quiz
What is an alternating drawing?
- [x] The string runs above and below in turn
- [ ] The knot has an even number of crossings
> Most small knots have such a drawing.

What does the Jones polynomial reveal here?
- [ ] The length of the string
- [x] The smallest number of crossings
> For alternating drawings the span of the exponents equals the number of crossings.
:::

::: recap
Alternating drawings without superfluous crossings are the best possible. The Jones polynomial proved it after a hundred years.
:::
