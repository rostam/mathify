---
title: Counting walks
part: 1
blurb: What happens when you multiply a network by itself.
---
How many ways are there to get from A to B in exactly two steps? You go first to some dot in between, then on to B. So count the dots joined to both.

That is just what happens when you multiply the table by itself. For each dot in between, multiply "is A joined to it?" by "is it joined to B?", and add everything up.

::: demo walks
Make the walk longer. Each number counts the walks from the row dot to the column dot.
:::

::: theorem The Walk Theorem
Multiply the {a:adjacency matrix} by itself so that it appears $k$ times. The entry in row A and column B is {a:the number of} {g:walks from A to B with exactly $k$ steps}.
:::

A walk may use the same line several times and may turn back.

## What you can read off

- **Two steps back to yourself**: you go to a neighbour and return. So the diagonal of $A^2$ shows the degrees.
- **Three steps back to yourself**: you have walked around a triangle. Each triangle is counted 6 times in all, since it has 3 starting points and 2 directions. So a machine can count triangles without looking for them.

Sociologists count triangles to measure how close a circle of friends is: are your friends also friends with each other?

::: precise
$(A^k)_{ij}$ is the number of walks of length $k$ from $i$ to $j$. The number of triangles is $tr(A^3)/6$.
:::

::: quiz
The entry of $A^2$ for two dots is 3. What does that mean?
- [x] They have three neighbours in common
- [ ] They are three steps apart
> Each common neighbour gives one walk of two steps.

The diagonal of $A^3$ adds up to 24. How many triangles are there?
- [x] 4
- [ ] 8
> Divide by 6: three starting points times two directions.
:::

::: recap
Multiplying the table counts walks. So algebra can see triangles and common friends.
:::
