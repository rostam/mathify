---
title: The table of characters
part: 4
blurb: All about a group on one sheet of paper.
---
In lesson 10 each shuffle received one number in each world. Write all of them into one table: a row for each {g:world}, which is a shape, and a column for each {g:kind of shuffle}.

::: demo ac-table
Tap a number. The words below tell you what it means.
:::

What is a kind of shuffle? Every shuffle splits into *cycles*. If card 1 goes to place 2, card 2 to place 3 and card 3 to place 1, that is a cycle of length 3. The lengths of all the cycles together make a partition of $n$! So there are as many columns as rows, and the table is square.

- In the column of the shuffle that does nothing you find the {a:dimensions}, that is, the numbers of tableaux.
- The top row consists of 1s only, for there nothing moves.
- The bottom row shows the signs of lesson 7.

::: theorem Orthogonality of Characters (Frobenius)
Multiply {a:two different rows} place by place, count each column as often as it has {g:shuffles}, and add up. The result is {a:always 0}. A row with itself gives {a:$n!$}.
:::

So the rows stand at right angles to each other, in a space with one dimension for each kind of shuffle. This makes them a perfect measuring instrument. If you have an unknown world, calculate its numbers and compare them with each row. This tells you exactly which building blocks it contains, and how often.

How do you calculate the numbers? Once again with boxes. For each cycle, peel off a strip of that length from the rim of the shape. Each way of peeling counts plus or minus, depending on whether the strip touches an odd or an even number of rows. This rule is due to Francis Murnaghan and Tadashi Nakayama.

All the numbers in the table are *whole*. For most groups that is not so.

::: precise
$∑ χ^λ(w)χ^μ(w) = n! δ_{λμ}$ over $w ∈ S_n$. Murnaghan–Nakayama: $χ^λ(α) = ∑ (-1)^{ht(R)} χ^{λ∖R}(α∖α_1)$ over the border strips $R$ of size $α_1$. Miller conjectured that almost all entries are even as $n$ grows, and Peluse and Soundararajan proved it, and the same for multiples of any other prime.
:::

::: quiz
What do you find in the column of the shuffle that does nothing?
- [x] The dimensions of the worlds
- [ ] Only zeros
> If nothing moves, the number is the full dimension.

Why does the table have as many rows as columns?
- [x] Both belong to the partitions of $n$
- [ ] That is chance
> The rows are shapes, the columns are lists of cycle lengths.
:::

::: recap
The character table holds one number for each shape and each kind of shuffle. Its rows are at right angles, and with it any symmetry can be taken apart.
:::
