---
title: Squares that add up
part: 18
blurb: An old success.
---
Take a square with side 3 and one with side 4. Together they have as many cells as {g:a square} with side 5: {a:9 + 16 = 25}. That is no accident of small numbers. More than 3,500 years ago people in Babylon knew far larger examples.

::: demo px-squares
Choose two squares. Do the cells form a new square?
:::

How do you find more of them? With a recipe. Choose two numbers, a larger one $u$ and a smaller one $v$. Then form {a:$u^2 − v^2$}, {a:$2uv$} and {a:$u^2 + v^2$}. With 2 and 1 you get 3, 4 and 5. With 3 and 2 you get 5, 12 and 13.

::: theorem Euclid's recipe
For whole numbers {a:$u > v$} the squares of {a:$u^2 − v^2$} and {a:$2uv$} always add up to {g:the square of $u^2 + v^2$}.
:::

So with squares there are infinitely many solutions, and the recipe finds all that have no common factor. The question of this course is: **what happens with cubes and higher powers?**

::: precise
Every solution of $a^2 + b^2 = c^2$ in positive integers without a common factor has, up to order, the form $u^2 − v^2, 2uv, u^2 + v^2$ with coprime $u > v$, not both odd.
:::

::: quiz
What does the recipe give for 2 and 1?
- [x] 3, 4 and 5
- [ ] 2, 3 and 4
> 4 − 1 = 3, 2 × 2 × 1 = 4 and 4 + 1 = 5.

How many solutions are there with squares?
- [x] Infinitely many
- [ ] Five
> For every pair of numbers the recipe gives one.
:::

::: recap
Two squares can add up to a square, and a recipe gives infinitely many examples. With higher powers it becomes exciting.
:::
