---
title: What nobody knows yet
part: 7
blurb: Open problems, the breakthroughs of 2026, and where to read more.
---
After 35 lessons you have reached the edge of the map. A few lessons ago you could not even have read these questions.

The edge is moving fast. In 2026 several famous problems got answers, many of them found with the help of artificial intelligence. Some of those answers have been checked by computer but not yet fully read by people. This page gives the state on **22 December 2026**, so look for news before you rely on it.

## Still open

- **The Hodge conjecture** (lesson 32). Which holes are made by polynomials? It carries a prize of a million dollars. It is known for some families, such as certain doughnuts of complex dimension 4, by work of Eyal Markman, but not in general.
- **Untangling on a clock** (lesson 15). Hironaka's theorem works over the complex numbers. In clock arithmetic it is known up to dimension 3. From dimension 4 on, there is no generally accepted proof.
- **The Jacobian conjecture in the plane.** Take a rule that moves the points of the plane, made of polynomials. If it never folds or squashes, even close up, can it always be undone by polynomials? With two variables nobody knows. The story with three is told below.
- **Which cubic shapes have a dial?** A smooth cubic curve has none, and a smooth cubic surface always does. For cubics of dimension 4 a typical one has none, according to a 2025 paper by Ludmil Katzarkov, Maxim Kontsevich, Tony Pantev and Tony Yue Yu. Yet some special ones do, and we still have no complete test for telling which.
- **Abundance.** The plan for sorting all shapes (lesson 33) has a last step, called the abundance conjecture. It is proved up to dimension 3 and open above.
- **Why mirrors?** Kontsevich's explanation of mirror symmetry (lesson 34) is proved in many examples, but not in general.

## Answered in 2026

**The Jacobian conjecture in three variables is false.** It was stated in 1939 and believed by many. In July 2026 Levent Alpöge published a rule with three variables, found with an AI model. It never folds or squashes anywhere, yet it sends three different points to the same place. We checked this for ourselves with exact arithmetic, and you could do it by hand:

$$(0, 0, -1/4), (1, -3/2, 13/2), (-1, 3/2, 13/2)$$

All three go to $(-1/4, 0, 0)$.

::: precise
The map is $F = ((1 + xy)^3z + y^2(1 + xy)(4 + 3xy), y + 3x(1 + xy)^2z + 3xy^2(4 + 3xy), 2x - 3x^2y - x^3z)$. Its Jacobian determinant is the constant $-2$.
:::

**Nagata's conjecture.** How low can the degree of a curve be if it has to pass several times through many given points? Masayoshi Nagata gave his guess in 1959. A proof by OpenAI was rewritten and examined by the geometer Thomas Eckl in December 2026.

## Announced, and still being read

These proofs were written in a language that a computer can check line by line, and an independent run of those checks at MIT was passed. That is strong evidence. What remains is for people to read them, and to confirm that the computer's version says what we mean.

**Dots on clocks and fraction points.** Mordell's theorem gives each {g:elliptic curve} a finite starter kit (lesson 18). The number of points in it that never return to zero is the {a:rank}. In the early 1960s Bryan Birch and Peter Swinnerton-Dyer had a computer count points on many clocks. For each clock they divided the count by $p$, then multiplied the results.

::: demo bsd
Include more and more clocks. Which curve climbs fastest?
:::

A curve with many fraction points should have slightly more dots on every clock, so its product should grow faster. The figure is a rough guide, since the lines wobble. The exact statement about the rank is the **Birch and Swinnerton-Dyer conjecture**. OpenAI announced a proof on 19 December 2026. The million-dollar prize has not been awarded, and a finer formula in the same conjecture remains open for elliptic curves over the fractions.

**Few fraction points on saddle shapes.** Faltings settled it for curves (lesson 22). The **Bombieri–Lang conjecture** says that in every dimension, the {a:fraction points} of a saddle-shaped {g:variety} are confined to a {g:smaller shape} inside it. A proof was announced in December 2026, as part of a larger statement called Vojta's conjecture.

**Finding every fraction point.** Faltings' theorem says a list is finite but not when it is complete. The same December work includes statements with explicit limits. Whether they lead to a practical method is not yet clear.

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

- *Elliptic Tales* by Avner Ash and Robert Gross. For general readers, and leads up to the Birch and Swinnerton-Dyer conjecture.
- *Algebraic Geometry: A Problem Solving Approach* by Thomas Garrity and others. Learn by doing, starting with conics.
- *Ideals, Varieties, and Algorithms* by David Cox, John Little and Donal O'Shea. A friendly first textbook with computers.
- *Undergraduate Algebraic Geometry* by Miles Reid. Short and lively, and it includes the 27 lines.
- *3264 and All That* by David Eisenbud and Joe Harris. The art of counting shapes, for later.
- *The Rising Sea* by Ravi Vakil. The modern theory in full.

::: quiz
What does the Birch and Swinnerton-Dyer conjecture connect?
- [x] Dots on clocks and the supply of fraction points
- [ ] Holes and knots
> Counting in finite worlds reveals how large the starter kit must be.

A computer has checked a proof line by line. What do people still have to confirm?
- [x] That the statement it checked is the one we care about, and why it is true
- [ ] Every single line, by hand, before anything can be believed
> The computer guarantees the steps. It cannot tell you whether the question was put to it correctly, and it does not explain.

What does Faltings' theorem leave out?
- [ ] A proof that the list exists
- [x] A sure way to know when the list is complete
> It is the theme of lesson 4 again: knowing that something is finite is not the same as finding it.
:::

::: recap
The subject is alive and moving fast. Its open questions use the same ideas you met with a circle and a line.
:::
