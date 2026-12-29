---
title: The sliding game
part: 3
blurb: A gap wanders through the boxes, and after a while all is as before.
---
Do you know the puzzle with 15 tiles and a gap? You can play the same with a tableau. Take out the 1. A gap appears. The *smaller* of the two numbers to its right and below it slides in. The gap moves on, until it reaches the edge.

::: demo ac-slide
Do one round after the other. How many rounds does it take until everything is back?
:::

Marcel-Paul Schützenberger invented this game around 1963, and since then it has had the French name of the sliding puzzle, *jeu de taquin*. Rows and columns stay in order at every step, since it is always the smaller number that slides.

In the demo a new largest number is put into the place where the gap ends, and all the numbers go down by one. This is one round.

::: theorem Schützenberger’s Theorem
Play this game on a {g:rectangle}. After {a:as many rounds as there are boxes}, the {g:tableau} is {a:exactly the same as at the start}.
:::

A rectangle of 3 by 4 boxes has 462 tableaux. You would expect some of them to need hundreds of rounds. But after 12 rounds each one is back! For most other shapes there is no such thing.

For two rows you can see why. Translate the tableau into brackets (lesson 1), and draw each pair as an arc between points on a circle. One round simply {g:turns the circle by one step}. After a full turn everything is as it was. For three rows there is a similar picture with little networks. For more rows it took much longer, and researchers are still looking for the best pictures.

The second miracle: if you have several gaps, you may slide them in {a:any order}. The final result is always the same. This makes the game into a precise tool, and with it one can prove the rule of lesson 19.

::: precise
Promotion on standard tableaux of rectangular shape $a × b$ satisfies $∂^{ab} = 1$, and together with $f^λ(q)$ exhibits cyclic sieving (Rhoades, 2010). The rectification of a skew tableau under jeu de taquin is independent of the order of slides.
:::

::: quiz
Which number slides into the gap?
- [x] The smaller of the two neighbours to the right and below
- [ ] Always the one on the right
> Otherwise a larger number would stand before a smaller one.

A rectangle has 3 by 3 boxes. After how many rounds is every tableau surely back?
- [x] 9
- [ ] 3
> After as many rounds as there are boxes.
:::

::: recap
In the sliding game a gap wanders through the tableau. On rectangles everything is back at the start after as many rounds as there are boxes.
:::
