---
title: The two-way test
part: 2
blurb: If each fits into the other, both are equally large. That is not as obvious as it sounds.
---
Often it is hard to find a perfect pairing. It is much easier to show that one collection *fits into* the other, with something left over. Suppose A fits into B, and B fits into A. Are they equally large then?

For finite collections, of course. For infinite ones it has to be proved, because there something can be left over and still nothing is missing.

::: demo cx-ends
Pair a line with its end point with a line without it. The hotel helps.
:::

Here is the smallest example. One line includes its end point 1, the other does not. Which partner does the end point get? We use the hotel: 1 goes to 1/2, 1/2 goes to 1/4, 1/4 goes to 1/8, and so on. All other points stay where they are. Nobody is left over.

::: theorem The Cantor–Schröder–Bernstein Theorem
If {g:A fits into B} and {g:B fits into A}, then A and B have {a:the same size}.
:::

The proof does the same as the figure. Follow each member back and forth between A and B. This gives chains. Along every chain one can pair off neatly, and the chains never touch.

Cantor stated it without a complete proof. Dedekind had one in 1887, but kept it to himself. Felix Bernstein, a student of 19, gave one in Cantor’s seminar in 1897.

With this, sizes behave like numbers. If one is {a:not larger} and also {a:not smaller}, then both are equal. Only now does "between" have a clear meaning, and our question a clear sense.

::: precise
If there are injections $f: A → B$ and $g: B → A$, there is a bijection $A → B$. The proof does not need the axiom of choice. That any two sets can be compared at all is equivalent to the axiom of choice (Hartogs, 1915).
:::

::: quiz
A square fits into a line by weaving, and a line fits into a square. What follows?
- [x] Both have the same number of points
- [ ] The square is larger
> That is just the two-way test.

Which partner does 1/4 get in the figure?
- [ ] 1/4
- [x] 1/8
> Everyone in the row 1, 1/2, 1/4, … moves one place further.
:::

::: recap
If each of two collections fits into the other, they are equally large. So infinite sizes can be compared like numbers.
:::
