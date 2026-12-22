---
title: What nobody knows
part: 7
blurb: Five open problems you can now understand, and where to read more.
---
After 35 lessons you have reached the edge of the map. Here are five questions that, as far as this course knows, are still open. A few lessons ago you could not even have read them.

## 1. Can counting dots tell you how many fraction points there are?

Mordell's theorem gives each {g:elliptic curve} a finite starter kit (lesson 18). Some of its points can be added to themselves forever without returning. The number of those you need is called the {a:rank}. If it is 0, there are only finitely many fraction points.

How do you find the rank? In the early 1960s Bryan Birch and Peter Swinnerton-Dyer had an early computer count points on many clocks. For each clock they divided the count by $p$, then multiplied all the results together.

::: demo bsd
Include more and more clocks. Which curve climbs fastest?
:::

A curve with many fraction points should have slightly more dots on every clock, so its product should grow faster. The figure is a rough guide, since the lines wobble. The exact statement is the **Birch and Swinnerton-Dyer conjecture**, worth a million dollars. It is known in many cases of rank 0 and 1. Beyond that, very little is proved.

## 2. Does every shadow have a shape?

The **Hodge conjecture** from lesson 32. When is a hole of the right type made by polynomials?

## 3. Can singular points always be untangled on a clock?

Hironaka's theorem (lesson 15) works over the complex numbers. In clock arithmetic it is known up to dimension 3. In dimension 4 and above there is no generally accepted proof.

## 4. Do saddle-shaped varieties have few fraction points?

Faltings settled it for curves (lesson 22). The **Bombieri–Lang conjecture** says that in every dimension, the {a:fraction points} of a saddle-shaped {g:variety} are confined to a {g:smaller shape} inside it. For surfaces it is already open in general.

## 5. Can we find all the fraction points?

Faltings says a curve with two or more holes has finitely many. But no known method is guaranteed to list them for every curve, and to *know* that the list is complete.

## What holds it all together

Look at how often the same few ideas came back.

- **Enlarge the world until exceptions vanish**: complex numbers, the horizon, schemes.
- **Move to an easy case, because the count does not change**: Bézout, 27 lines, four lines.
- **Collect all shapes into a new shape**: Grassmannians and moduli.
- **Holes decide**: functions, fraction points, dots on a clock.

::: theorem The dictionary, one last time
Every question about {g:shapes} is a question about {a:equations}, and the other way round. When one side is stuck, try the other.
:::

## Where to go next

In rising order of difficulty:

- *Elliptic Tales* by Avner Ash and Robert Gross. For general readers, and leads up to question 1.
- *Algebraic Geometry: A Problem Solving Approach* by Thomas Garrity and others. Learn by doing, starting with conics.
- *Ideals, Varieties, and Algorithms* by David Cox, John Little and Donal O'Shea. A friendly first textbook with computers.
- *Undergraduate Algebraic Geometry* by Miles Reid. Short and lively, and it includes the 27 lines.
- *3264 and All That* by David Eisenbud and Joe Harris. The art of counting shapes, for later.
- *The Rising Sea* by Ravi Vakil. The modern theory in full.

::: quiz
What would a proof of the Birch and Swinnerton-Dyer conjecture connect?
- [x] Dots on clocks and the supply of fraction points
- [ ] Holes and knots
> Counting in finite worlds would reveal how large the starter kit must be.

Faltings' theorem says a certain list is finite. What is still missing?
- [ ] A proof that the list exists
- [x] A sure way to know when the list is complete
> It is the theme of lesson 4 again: knowing that something is finite is not the same as finding it.
:::

::: recap
The subject is alive. Its open questions use the same ideas you met with a circle and a line.
:::
