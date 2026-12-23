---
title: The crash
part: 25
blurb: False in high dimensions.
---
In 1993 Jeff Kahn and Gil Kalai refuted the conjecture in a paper of three pages. Their example lives in dimension 1,325. How can one think in 1,325 dimensions?

With {g:lists of zeros and ones}. A list with 1,325 entries is a point in dimension 1,325. Two lists are farther apart the {a:more places they differ in}. So a question about shapes becomes one about lists. And for lists there was a strong theorem: whoever avoids a certain number of agreements can have only few lists.

::: demo px-places
Tap to change the entries. When do two lists have the greatest distance?
:::

So each piece can hold only few lists, but there are very many lists in all. **Therefore one needs very many pieces**, far more than 1,326.

::: theorem Kahn and Kalai (1993)
In {g:high dimensions} Borsuk's rule is false. The number of pieces needed grows even {a:faster than any power of the dimension}.
:::

After that a hunt began for the lowest dimension with an exception: 946, then 561, 323, 298. In 2013 Andriy Bondarenko reached 65 with a network of 416 points. Then came 64, and in May 2026 Max Grinsztajn found one in dimension 63 with the help of an AI model.

::: precise
Kahn and Kalai use a theorem of Frankl and Wilson on families of sets with one forbidden intersection size. The number of pieces is at least $1.2^{√d}$ for large $d$.
:::

::: quiz
What takes the place of points in 1,325 dimensions?
- [x] Lists with 1,325 entries
- [ ] Drawings with 1,325 colours
> Each entry says how far to go in one direction.

Why does one need so many pieces?
- [x] Each piece can hold only few of the many lists
- [ ] The pieces are too large
> A theorem about lists limits each piece.
:::

::: recap
In 1993 Borsuk's rule fell in very high dimensions. Then the record was lowered bit by bit, down to dimension 63.
:::
