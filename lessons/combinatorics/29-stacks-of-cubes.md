---
title: Stacks of cubes
part: 6
blurb: From counting boxes to the frozen edge of disorder.
---
Pile cubes into the corner of a room. The rule: the height may never grow as you go away from the corner. You draw a Young diagram in *three* dimensions.

::: demo ac-cubes
Add cubes, or press “Random stack”. Then make the room larger.
:::

Look at the picture in another way. Forget the cubes, and you see a {g:floor made of rhombic tiles} in three colours! Every stack is a tiling of a hexagon, and every tiling is a stack. The eye jumps from one to the other.

::: theorem MacMahon’s Formula
The number of {g:stacks of cubes} in a room of $a$ by $b$ by $c$ is a {a:simple product}, with one factor $(i + j + k - 1)/(i + j + k - 2)$ for {a:each cube of the full room}.
:::

Percy MacMahon, who had been an officer in the British army in India, found this around 1900. For a room of 2 by 2 by 2 it gives {a:20}, for 3 by 3 by 3 already {a:980}.

You can prove it with paths. Follow the tiles of two of the colours from left to right, and you get {g:paths that do not touch each other}. A theorem by Bernt Lindström, Ira Gessel and Gérard Viennot says that such families of paths are counted by a single {a:determinant}, a number calculated from a table. The bad families, with paths that touch, cancel in pairs by the same trick as in lesson 3: at the first meeting point the paths exchange their ends.

## The arctic circle

Make the room large and pile at random. In the six corners only one colour appears: there the picture is {g:frozen}. In the middle all three colours mix. And the border between order and disorder is a {a:perfect circle}! Henry Cohn, Michael Larsen and James Propp proved it in 1998. Melting crystals and random surfaces in physics behave in a similar way.

::: precise
$M(a, b, c) = ∏ (i + j + k - 1)/(i + j + k - 2)$ over $1 ≤ i ≤ a$, $1 ≤ j ≤ b$, $1 ≤ k ≤ c$. Without a room, $∑ pp(n)q^n = ∏ (1 - q^n)^{-n}$. Lindström–Gessel–Viennot: the signed count of nonintersecting path families is $det(p(a_i, b_j))$.
:::

::: quiz
What do you see if you forget the cubes?
- [x] A hexagon covered with rhombic tiles
- [ ] A circle
> Each visible face of a cube is one tile, and there are three directions.

What happens in the corners of a large random stack?
- [x] Everything lies in the same direction
- [ ] The disorder is greatest there
> The corners are frozen. Disorder is only inside the circle.
:::

::: recap
Stacks of cubes are tilings of a hexagon, and a simple product counts them. Large random stacks are frozen outside a circle.
:::
