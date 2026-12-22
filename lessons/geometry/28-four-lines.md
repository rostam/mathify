---
title: Two lines that meet four
part: 6
blurb: Schubert’s way of answering “how many?” without solving anything.
---
Take four pencils and hold them in the air at random angles. How many straight lines touch all four?

::: demo fourlines
Three lines are fixed in pink. Slide the black one.
:::

::: theorem Schubert’s four-line problem
For {g:four lines} in general position in complex projective space, there are {g:exactly two} lines that meet all of them.
:::

## Count the freedom first

A line in space takes 4 numbers to describe (lesson 20). Meeting one given line is 1 condition. Four lines give four conditions, so we expect finitely many answers. But why two?

## Schubert's trick

In 1879 Hermann Schubert had a cheeky idea. The answer does not change when the lines move, so *move them somewhere easy*.

1. Slide line 1 until it crosses line 2. They now lie in a flat plane, and share a point.
2. Slide line 3 until it crosses line 4. They too share a plane and a point.
3. Which lines meet all four? One is the line through the two shared points.
4. The other is the line where the two planes cut each other. It lies in both planes, so it meets everything.

There are no others. The answer is 2. You have just solved it in your head.

## The space of all lines

Behind the trick is a big idea. Collect *every* line in space and treat each one as a single {g:point} of a new shape. That shape has dimension 4 and is called a {g:Grassmannian}. "Lines that meet line 1" is a shape inside it. So a question about lines becomes a question about where four shapes meet, which is Bézout's kind of question.

## Trust, but verify

Schubert's trick gave astonishing answers. For example, 5,819,539,783,680 is his number of twisted cubic curves that touch 12 given surfaces of degree 2. But why was moving the lines allowed? In 1900 David Hilbert made a solid foundation for Schubert's method number 15 on his list of problems for the new century. Much of twentieth-century geometry grew from the effort, and Schubert's enormous number was confirmed.

::: precise
In the cohomology ring of the Grassmannian $G(2, 4)$, the lines meeting a given line have class $σ_1$, and $σ_1^4 = 2$ times the class of a point.
:::

::: quiz
What is a single point of a Grassmannian of lines?
- [ ] A place where two lines cross
- [x] A whole line
> The shape is a catalogue. Each of its points stands for one line in space.

In the figure, the yellow lines vanish for some positions. Is the theorem wrong?
- [x] No, both have become complex
- [ ] Yes, for those positions
> The count of two is for complex space, just as in Bézout's theorem.
:::

::: recap
To count shapes, collect them all into a new shape, move the conditions to an easy position, and count there.
:::
