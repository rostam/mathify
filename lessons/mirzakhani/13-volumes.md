---
title: A ladder of volumes
part: 3
blurb: Each volume from the simpler ones before it.
---
The trick of the last lesson works for every surface. If you cut a complicated surface along loops, you get simpler ones. Their volumes are already known. So you climb a ladder, step by step. Mathematicians call this a {a:recursion}.

To make it work, Mirzakhani had to allow surfaces with {g:openings} of lengths $L_1, L_2, …$. That sounds like more work, but it makes the ladder possible: each cut creates new openings.

::: demo ladder
Choose a surface, and change the length of its openings.
:::

::: theorem Mirzakhani’s Volume Theorem (2007)
The {a:volume of the space of all shapes} of a surface with $g$ holes and openings of lengths $L_1, …, L_n$ is a {a:polynomial} in the squares of these lengths. All its {a:coefficients} are positive fractions times powers of $π$, and there is a {a:recipe} to calculate them one after another.
:::

A *polynomial* is the simplest kind of formula, with only sums and products. Nobody expected that the size of such a twisted space would be given by something so simple.

Before her thesis, only some of these volumes were known, and mostly for lengths zero. Now a computer can list them.

## Why the openings matter

It seems a detail that she kept the lengths $L$ in the formula. But they carry information: the coefficients in front of the $L$'s turned out to be famous numbers in their own right. That is the next lesson.

::: precise
$V_{1,1}(L) = (L^2 + 4π^2)/48$, $V_{0,4} = (L_1^2 + … + L_4^2 + 4π^2)/2$, $V_{1,2} = (4π^2 + L_1^2 + L_2^2)(12π^2 + L_1^2 + L_2^2)/192$. Here $V_{1,1}$ is counted with weight 1/2. The degree in $L$ is $6g - 6 + 2n$.
:::

::: quiz
What does the recursion do?
- [x] It finds the volume for a complicated surface from those of simpler ones
- [ ] It estimates the volume with random numbers
> Cutting along loops leads to simpler surfaces.

What kind of formula gives the volumes?
- [x] A polynomial in the squares of the lengths
- [ ] An endless sum
> That is why they can be written down exactly.
:::

::: recap
Volumes of moduli spaces are polynomials, and each follows from the ones before.
:::
