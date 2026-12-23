---
title: Digits should not matter
part: 19
blurb: What was announced in 2026.
---
In 1998 Stephen Smale made a list of great problems for the new century. The ninth reads: is there a method for linear planning whose number of steps depends **only on the number of products and limits**?

::: demo px-tie
Add digits. The two best corners become almost equal. Can you still tell them apart?
:::

The figure shows the difficulty. If the direction of profit is almost at right angles to an edge, two corners are almost equally good. To tell them apart you need more and more digits.

::: theorem Smale's ninth problem (announced in 2026)
There is {g:a method} for every linear planning task whose number of steps is limited by a fixed power of {a:the number of products and limits}.
:::

## Changing the units

If one number is tiny next to another, you overlook it. The method therefore **changes the units** again and again, as if you switched from kilometres to millimetres. Each time some entries become large, and their signs can be trusted. Many such looks together reveal which {g:limits} matter for the best plan. The rest is solving equations.

## Has it been checked?

The method for tasks with fractions has been checked by computer in Lean, and so have the long ways from lesson 3. Two developers of planning software, Henrik Friberg and Erling Andersen, have explained the frame of the proof in familiar terms. They say openly that the central step remains unexplained and that they do not confirm the result. A group in Peking has published a faster version. Gil Kalai calls it big progress. We found no full review by 23 December 2026.

**Will planning programs now be faster?** No. Even the improved version may need a number of steps like {a:$m^{50}$}. With 10 limits that is a 1 with 50 zeros. The result is about what is possible in principle.

## What is still open

- Is there a method of this kind that is also useful in practice?
- Is there a clever rule for the walk along the edges for tasks that have been rewritten suitably? The long ways do not rule this out.

::: quiz
What should the number of steps not depend on?
- [x] The number of digits
- [ ] The number of products
> With more products it may take longer, but not with longer numbers.

What does the result mean for practice?
- [x] Nothing for now, for the number of steps is far too large
- [ ] All timetables will be better tomorrow
> It answers a question of principle.
:::

::: recap
According to a paper from 2026 there is a method whose number of steps does not depend on the digits. It is far too slow for practice.
:::
