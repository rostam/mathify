---
title: Why minus helps
part: 15
blurb: Cancelling makes it fast.
---
How does a computer find a determinant without adding up all products? It uses a trick that you may know from solving equations.

You may **subtract a multiple of one row from another**, and the determinant does not change. So you create zeros, one after another, until everything below the diagonal is zero. Then only {g:one single choice} is left whose product is not zero: the diagonal. You multiply these numbers, and that is it.

::: theorem Elimination
The {a:determinant} of a table with $n$ rows can be found in about {a:$n^3$ steps}.
:::

It works because of the minus signs. If you add a row to another, extra products appear, but they cancel in pairs. With the permanent they **do not cancel**. They pile up, and the trick fails.

::: demo px-work
Make the table larger. Compare the work for the two twins.
:::

For the permanent there are tricks too. The best known is due to Herbert Ryser (1963) and needs about {a:$n × 2^n$} steps. That is far better than $n!$, but it still **doubles with each row**.

Is there perhaps a clever trick for the permanent that nobody has found? For decades people searched for a way to write the permanent as a determinant, for example by changing some signs. For two rows that works. George Pólya asked about it as early as 1913. For three rows and more no choice of signs will do.

::: precise
Gaussian elimination uses $O(n^3)$ operations. Ryser's formula sums over the $2^n$ subsets of columns. Over a field in which $1 + 1 = 0$ plus and minus are the same, and so are both twins.
:::

::: quiz
Why does the trick with rows fail for the permanent?
- [x] The extra products do not cancel
- [ ] The permanent has more products
> Without minus signs, nothing disappears.

What does Ryser's method cost?
- [x] The work about doubles with each row
- [ ] About as much as a determinant
> It is much better than trying everything, but still hopeless for large tables.
:::

::: recap
Thanks to its minus signs the determinant can be calculated quickly by making zeros. For the permanent only methods are known whose work doubles with each row.
:::
