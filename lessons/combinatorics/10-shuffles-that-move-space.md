---
title: Shuffles that move space
part: 2
blurb: How a group shows its character.
---
A list of all permutations is dull. You learn more about a group by letting it *act*. Give it something to move, and watch.

::: demo ac-act
The same six shuffles act in three worlds. Each world answers with one number.
:::

Three things can be shuffled in six ways. Let them act on

- a {g:world with one dimension in which nothing happens};
- a {g:line} that is reversed by every swap and left alone by every turn;
- the {g:plane}, in which a triangle with corners 1, 2, 3 is turned and reflected.

Such an action is called a {g:representation}. The three are *simplest* building blocks: none can be split into smaller ones. And there are no others. Everything that these six shuffles can ever do in a space is put together from these three, as a molecule is made of atoms.

::: theorem The Building Blocks of the Symmetric Group
The {g:building blocks} of the permutations of $n$ things correspond exactly to the {a:partitions of $n$}.
:::

For $n = 3$ there are three partitions: 3, 2 + 1 and 1 + 1 + 1. They belong to the three worlds, in this order: nothing moves, plane, reversed line. For $n = 4$ there are five, and for $n = 10$ there are 42. This was found around 1900 by Georg Frobenius and, quite independently, by the English clergyman Alfred Young. He invented the diagrams made of boxes for this purpose.

So a question about symmetry in space becomes one about boxes. How many dimensions does the world of a shape have? How do you take two worlds together? The answers will all be found by filling boxes.

Each shuffle also gets a {a:number} in each world: roughly, how much stays in place, minus how much is reversed. This is the {a:character}. The numbers are surprisingly powerful: two worlds with the same characters are the same.

::: precise
Over $ℂ$ the irreducible representations (Specht modules $S^λ$) of $S_n$ are indexed by partitions $λ$ of $n$. The character is $χ^λ(w) = tr(w | S^λ)$. For $S_3$: trivial, sign and the two-dimensional reflection representation.
:::

::: quiz
How many building blocks does the group of permutations of 4 things have?
- [ ] 24
- [x] 5
> As many as there are partitions of 4.

In the plane a swap has the number 0. Why?
- [x] One direction stays, the other is reversed, and 1 − 1 = 0
- [ ] Because nothing moves
> A swap acts on the triangle as a mirror.
:::

::: recap
A group shows what it is by acting on spaces. For permutations of $n$ things, the simplest actions correspond to the partitions of $n$.
:::
