---
title: One tile in space
part: 17
blurb: What was announced in 2026.
---
On a line and in the plane, sliding tiles made of squares can always repeat. In very high dimensions that is not so. **Where does it begin to go wrong?** Perhaps only in dimension 100?

::: theorem A tile in space (announced in 2026)
There is {g:a tile made of cubes} in ordinary space, in {a:3 dimensions}, that fills space by sliding but never in a repeating pattern.
:::

::: demo px-dims
Choose the dimension. What is known about sliding tiles?
:::

So it goes wrong as early as it can.

## Packing a puzzle into a tile

The paper takes the infinite Sudoku of Greenfeld and Tao, which works with the last digits of numbers. The Sudoku lives in the plane. All its rules have to fit into {a:one more direction}. For this the authors arrange the rules in a circle, like hours on a clock, and roll the circle out in the third direction.

If the tile could fill space with repetition, the Sudoku would also have a repeating solution. But the trap with the digits rules this out.

You cannot buy this tile. It consists of an enormous number of cubes that do not even hang together, like a cloud that moves as one piece.

## Has it been checked?

The result has been checked by computer in Lean. Bogdan Grechuk has explained it for a wide audience. And two experts, Erik Demaine and Stefan Langerman, have built on it: with the same method they show that **no computer program** can decide for every tile of cubes whether it fills space. Their tile hangs together, and that proof has also been checked in Lean. We found no formal review by 23 December 2026.

## What is still open

- Can a program decide for every **pair** of tiles whether they cover the plane by sliding? For three tiles the answer is no.
- Is there a simple tile of this kind that you could hold in your hand?

::: quiz
From which dimension on does repetition fail?
- [x] From 3 on
- [ ] From 2 on
> On the line and in the plane there is always a repeating pattern for tiles made of squares.

What does the tile in space look like?
- [x] It is a huge cloud of cubes
- [ ] It is a cube with a dent
> The cubes do not hang together, but they always move together.
:::

::: recap
According to a paper from 2026 there is a tile in space that fills it by sliding, but only without repetition. In the plane that is impossible.
:::
