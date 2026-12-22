---
title: Combining shapes with “and” and “or”
part: 1
blurb: Multiplying equations glues shapes together. Listing them finds the overlap.
---
You have a {g:circle} and a {g:line}. There are two natural ways to combine them.

::: demo andor
Switch between the two buttons, then slide the line.
:::

## "Or" means multiply

Suppose we want one equation that draws the circle *and* the line in the same picture. A point should pass if it is on the circle **or** on the line.

The trick is a fact you learned at school: if two numbers multiply to zero, at least one of them is zero. So move everything to one side in each equation, then multiply.

- Circle: $x^2 + y^2 - 4 = 0$
- Line: $y - x = 0$
- Both together: $(x^2 + y^2 - 4)(y - x) = 0$

That single equation is true exactly when the first part is zero or the second part is zero. {a:Multiplying} on the algebra side is {g:gluing} on the geometry side.

## "And" means list them

Now suppose a point must be on the circle **and** on the line. We write down both equations and demand that both hold. A list of equations like this is called a {a:system}. The shape it draws is the {g:overlap}, here two points.

Solving a system of equations, which may have felt like dry work at school, is really asking where shapes meet.

::: theorem Two entries in the dictionary
{a:Multiplying} equations gives the {g:union} of their shapes. {a:Listing} equations together gives their {g:intersection}.
:::

::: precise
$V(fg) = V(f) ∪ V(g)$ and $V(f, g) = V(f) ∩ V(g)$. These rules make varieties the closed sets of a topology, called the Zariski topology.
:::

Those are the first two lines in a dictionary between algebra and geometry. We will add to it in almost every lesson.

::: quiz
What does $xy = 0$ draw?
- [ ] One point
- [x] Two crossing lines
- [ ] A curve
> It is true when $x = 0$ (a vertical line) or when $y = 0$ (a horizontal line).

What does the list $x = 0$, $y = 0$ draw?
- [x] One point
- [ ] Two crossing lines
> Both must hold, so only the point where the two lines cross is left.
:::

::: recap
Multiply equations to glue shapes together. List equations to find where shapes overlap.
:::
