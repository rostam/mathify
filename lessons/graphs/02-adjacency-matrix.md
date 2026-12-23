---
title: A network as a table
part: 1
blurb: The simple table that opens the door to algebra.
---
On the back of an old road atlas there is a table: one row and one column for each city. Let us make such a table for a network. Write {a:1} where the row dot and the column dot are joined, and {a:0} where they are not.

::: demo table
Choose a dot. Find its row in the table.
:::

It is called the {a:adjacency matrix}. A *matrix* is simply a table of numbers.

::: theorem The table knows everything
The {a:adjacency matrix} contains the {g:whole network}. Its {a:row sums} are the {g:degrees}, and it is {a:symmetric}: reflecting it in its diagonal changes nothing.
:::

It is symmetric because a line from A to B is also a line from B to A.

## Why a table is more than a list

You can *calculate* with tables. They can be added and multiplied, and that is what algebra lives on. The next lesson shows that multiplying this table by itself has a clear meaning.

There is one catch. If you number the dots differently, the rows and columns are shuffled, and the table looks different although the network is the same. So we should look for things about the table that *do not change* when you shuffle it. Finding those is the theme of part 2.

::: precise
$A$ is the $n × n$ matrix with $A_{ij} = 1$ if $i$ and $j$ are adjacent, else 0. Relabelling by a permutation matrix $P$ replaces $A$ by $P^TAP$.
:::

::: quiz
A row of the table contains four ones. What does that mean?
- [x] That dot has four neighbours
- [ ] The network has four lines
> Each one in the row stands for one neighbour.

All the ones in the table are added up. What do you get?
- [ ] The number of lines
- [x] Twice the number of lines
> Each line appears twice, once in the row of each end.
:::

::: recap
A network can be written as a table of zeros and ones. Now we can calculate with it.
:::
