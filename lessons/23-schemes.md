---
title: Numbers are shapes too
part: 5
blurb: Grothendieck’s schemes, the idea that joined it all together.
---
Our dictionary turns {g:shapes} into {a:algebra}. Around 1960 Alexander Grothendieck asked a daring question. What if we read it backwards, for *every* algebra? What if any system in which you can add, subtract and multiply is secretly a shape?

Try it on the most ordinary system there is, the whole numbers.

::: demo primes
Choose a number and see its graph.
:::

## The shape of the whole numbers

In lesson 11, the points of a shape matched the biggest possible ideals. For the whole numbers, those match the {g:prime numbers}. So the "shape" of the whole numbers is a kind of line whose points are 2, 3, 5, 7, 11 and so on.

And a number like 60 is a {a:function} on that line. Its value at the point 7 is its remainder on division by 7, which is 4. It is *zero* at 2, 3 and 5, exactly the primes that divide it.

So factoring a number and finding where a curve crosses the axis are the same activity. Unique factoring into primes looks just like breaking a shape into its pieces.

A shape built this way is called a {g:scheme}.

::: theorem The perfect dictionary
Every {a:number system} with commutative addition and multiplication is the full set of {a:functions} on exactly one basic {g:shape}, called an affine scheme. Maps between the shapes match maps between the systems, with arrows reversed.
:::

Nothing is lost any more. Other schemes are made by gluing these basic ones together, as a globe can be covered by flat maps.

## Two old problems, solved

**Powers become visible.** In lesson 11 the picture could not tell $x = 0$ from $x^2 = 0$. As schemes they are different. The second is a line with a trace of extra thickness, the memory of two lines that merged. Multiplicity from lesson 7 is now part of the shape itself.

**Clocks and complex numbers live together.** Take an equation with whole-number coefficients. As a scheme it stretches over the line of primes. Above the point 7 sits its version on a 7-hour clock, above 11 its version on an 11-hour clock, and the version using fractions belongs to the same shape. That is why the dots in lesson 21 can know about holes.

This was the language in which the Weil conjectures, Faltings' theorem and Fermat's Last Theorem were proved.

::: precise
For a commutative ring $R$ with 1, the affine scheme $Spec R$ is the set of prime ideals of $R$ with the Zariski topology and its structure sheaf. The functor $Spec$ is an equivalence between the opposite of the category of commutative rings and the category of affine schemes. $Spec$ of the integers has the primes, and one extra "generic" point for the zero ideal.
:::

## Where you are now

You started with a point asking to be let into a circle. You have since met the central theorems of a subject that takes most mathematicians years to enter. You have the ideas. The full proofs are there when you want them.

To go further, in rising order of difficulty:

- *Elliptic Tales* by Avner Ash and Robert Gross. For general readers.
- *Algebraic Geometry: A Problem Solving Approach* by Thomas Garrity and others. Learn by doing, starting with conics.
- *Ideals, Varieties, and Algorithms* by David Cox, John Little and Donal O'Shea. A friendly first textbook with computers.
- *Undergraduate Algebraic Geometry* by Miles Reid. Short and lively, and it includes the 27 lines.
- *The Rising Sea* by Ravi Vakil. The modern theory in full.

::: quiz
Where is the number 15, seen as a function, equal to zero?
- [ ] At 15
- [x] At 3 and 5
- [ ] Nowhere
> The points are primes, and 15 leaves no remainder at 3 and at 5.

What can a scheme remember that an ordinary picture cannot?
- [x] The difference between $x = 0$ and $x^2 = 0$
- [ ] The colour of the curve
> The second carries a trace of extra thickness.
:::

::: recap
Every number system is a shape, and every number is a function on it. Algebra, geometry and arithmetic turn out to be one subject.
:::
