---
title: Walking at a steady pace
part: 1
blurb: Telling the path apart from the way you walk it.
---
Two people walk the same trail. One strolls, the other runs and stops for photographs. The {g:trail} is the same, but their timetables are different. Geometry is about the trail. So we need a way to forget the timetable.

## The fair timetable

There is one timetable that depends on the trail alone: walk so that every second takes you exactly one metre. Then "after 7 seconds" and "7 metres along the trail" mean the same.

::: demo pace
Compare equal steps in time with equal steps along the path.
:::

::: theorem Every trail has a fair timetable
A smooth {g:curve} that never stops can always be walked at {a:constant speed 1}. Apart from the starting point and the direction, there is {a:only one way} to do it.
:::

## How to measure a curved length

Replace the curve by many short straight steps and add them up. With shorter steps the total settles down. That final value is the {a:length}. It is how a phone turns a list of positions into "you ran 5.2 kilometres".

Be careful, though. It works because a smooth curve looks straight when you zoom in far enough. Rough shapes, such as a coastline, keep showing new wiggles at every zoom, and their length never settles.

Zooming in until things look straight is the key move of this whole subject. It is where the word *differential* comes from: tiny differences.

::: precise
The length of $c$ from $a$ to $b$ is the integral of $|c′(t)|$. Since $c′ ≠ 0$, the length function can be inverted and used as the new parameter.
:::

::: quiz
Why walk at speed 1?
- [ ] It is healthier
- [x] Then time tells you the distance along the path
> The timetable disappears and only the shape is left.

What happens to a smooth curve when you zoom in?
- [x] It looks more and more like a straight line
- [ ] New wiggles keep appearing
> That is exactly what "smooth" means here.
:::

::: recap
Walk every curve at speed 1. Then everything you measure belongs to the curve and not to the walker.
:::
