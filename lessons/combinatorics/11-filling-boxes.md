---
title: Filling boxes
part: 3
blurb: The favourite toy of this field.
---
Take a Young diagram. Write the numbers 1, 2, 3 … into the boxes, so that they {g:grow in every row from left to right and in every column from top to bottom}. That is all.

::: demo ac-fill
Tap the yellow boxes one after the other. Where can the next number go?
:::

A diagram filled in this way is a {g:standard Young tableau}. The word is French, and the plural is *tableaux*. You can also read it as a story: the number says in which order the boxes were added. At every moment there was a proper diagram.

Such stories are everywhere:

- **Elections.** Anna and Ben are standing. The votes are counted one by one, and Anna is never behind. Each vote for Anna goes into the first row, each vote for Ben into the second.
- **Work plans.** Every job has to wait until the one above it and the one on its left are done.
- **Mountain ranges.** If both rows have the same length, the first row lists the upstrokes and the second the downstrokes. So the tableaux with two rows of $n$ boxes are counted by the {a:Catalan numbers} of lesson 3!

::: theorem Young’s Theorem
The {g:world that belongs to a shape} (lesson 10) has as many {a:dimensions} as the shape has {g:standard tableaux}.
:::

The shape 2 + 1 has two tableaux: 1 2 over 3, and 1 3 over 2. So its world is a plane with two dimensions. That is right, as the triangle showed.

Young’s theorem connects two very different things. On the left is a space on which a group acts. On the right a child fills boxes with numbers. Whoever wants to know how large the space is can count.

How many tableaux does a shape have? For the shape 3 + 2 + 1 there are 16. For a square of 6 by 6 there are already more than 1.6 quadrillion. Is there a formula? Yes, and it is one of the loveliest in mathematics. It comes next.

::: precise
A standard Young tableau of shape $λ$ is a bijective filling of the boxes with $1, …, n$ that increases along rows and columns. Their number $f^λ$ is $dim S^λ$. Removing the box with $n$ gives $f^λ = ∑ f^μ$ over all $μ$ obtained by deleting a corner, which mirrors the restriction of $S^λ$ to $S_{n-1}$.
:::

::: quiz
Where does the 1 always stand?
- [x] In the top left corner
- [ ] Anywhere in the first row
> Every other box has a smaller number to its left or above it.

What does the number of tableaux of a shape tell you?
- [x] The dimension of the world that belongs to it
- [ ] The number of its boxes
> That is Young’s theorem. The shape 2 + 1 has 3 boxes, but 2 tableaux.
:::

::: recap
A standard tableau fills boxes with 1, 2, 3 … so that rows and columns grow. Their number is the dimension of a building block of symmetry.
:::
