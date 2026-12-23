---
title: Multiplying tables
part: 3
blurb: The calculation that computers do all day.
---
A café sells coffee and cake. Two branches write down how much they sold. The prices are in a second table, one column for summer and one for winter. How much did each branch take in each season?

You take a **row** of the first table and a **column** of the second, multiply the matching numbers and add. That is all there is to **matrix multiplication**.

::: demo px-entry
Choose an entry of the answer. See which numbers it needs.
:::

For tables with 2 rows and 2 columns there are 4 entries in the answer. Each needs 2 multiplications. That makes {a:8}. For 100 rows and columns there are 10,000 entries with 100 multiplications each, which makes a million.

::: theorem The school method
To multiply two {g:tables} with $n$ rows and $n$ columns row by column takes {a:$n^3$} multiplications.
:::

Why does it matter? Because computers do this all the time. Turning a picture in a game is a matrix multiplication. So is a weather forecast, the search for web pages, and nearly all the work of an AI model. If it could be done with fewer steps, everything would benefit.

For a long time everybody thought that $n^3$ was simply the price. Could it be done with less?

::: precise
For $n × n$ matrices $A$ and $B$ the product has entries $c_{ik} = a_{i1}b_{1k} + … + a_{in}b_{nk}$.
:::

::: quiz
How many multiplications does the school method need for tables of size 10?
- [x] 1,000
- [ ] 100
> There are 100 entries, and each needs 10 multiplications.

You double the size of the tables. How much more work is it?
- [x] 8 times
- [ ] Twice
> 2 × 2 × 2 = 8.
:::

::: recap
Row times column, multiply and add. The school method takes $n^3$ multiplications.
:::
