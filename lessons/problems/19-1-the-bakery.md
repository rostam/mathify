---
title: The bakery
part: 19
blurb: Making the best of what you have.
---
A bakery makes bread and cake. A loaf brings 2 euros, a cake 3. But flour, time and oven space are limited. **How many of each should it bake to earn the most?**

Every plan is a point in a picture: loaves to the right, cakes upwards. Each limit cuts off a part along {g:a straight line}. What remains is {g:the region of possible plans}.

::: demo px-plan
Choose a plan. Where is the profit highest?
:::

All plans with the same profit lie on a straight line too. If you demand more profit, this line moves. The last point that it touches in the region is the best plan. And this last point is always {g:a corner}.

::: theorem The best plan is at a corner
If {g:all limits are straight} and there is {a:a best value} at all, then it is reached at a corner, provided the region has corners.
:::

In the figure you can check all corners by hand. A real task may have a hundred thousand products and a million limits. Then there are more corners than atoms in the universe. **You need a method.** The task is called linear programming.

::: precise
Maximise $c · x$ subject to $Ax ≤ b$. The set of solutions is a polyhedron. If it has a vertex and the maximum is finite, then a vertex attains it.
:::

::: quiz
Where do you find the best plan?
- [x] At a corner of the region
- [ ] In the middle of the region
> In the middle you can always move on to a better plan.

What do the limits do in the picture?
- [x] Each cuts off a part along a straight line
- [ ] They make the region round
> So the region is a polygon.
:::

::: recap
Many planning tasks consist of straight limits and a value that should become as large as possible. The best plan lies at a corner.
:::
