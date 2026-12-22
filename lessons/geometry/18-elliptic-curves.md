---
title: Adding points on a curve
part: 4
blurb: Elliptic curves, where points can be added like numbers.
---
You can add numbers. Can you add *points*? On a smooth cubic, called an {g:elliptic curve}, you can. All it takes is a ruler.

::: demo group
Drag P and Q along the curve.
:::

## The rule

1. Draw the line through P and Q.
2. By Bézout, a line meets a cubic in 1 × 3 = 3 points. Two are P and Q, so there is exactly one more.
3. Flip that third point over the horizontal axis. Call the result P + Q.

To add P to itself, use the tangent line, which meets the curve twice at P. The point at infinity plays the part of zero.

::: theorem The group law
With this rule, the points of an {g:elliptic curve} obey the {a:usual laws of addition}. Order does not matter, there is a zero, every point has an opposite, and $(P + Q) + R = P + (Q + R)$.
:::

Most of these are easy to see. The line through P and Q is the line through Q and P, so order cannot matter. The opposite of a point is its mirror image.

The last law, that grouping does not matter, is the surprise. It means two quite different chains of ruler lines always end at the same spot. The proof is a cousin of Pascal's theorem: it counts cubics through nine points.

## Finding all the fraction points

If P and Q have fraction coordinates, so does P + Q. So from a few points you can make many more. In 1922 Louis Mordell proved how far this goes.

::: theorem Mordell’s Theorem
All the points with {a:fraction coordinates} on an elliptic curve whose equation uses only fractions can be built from a {a:finite starter kit}, using only this addition.
:::

Mordell's proof does not tell you how to find the starter kit. How large must it be? That is the Birch and Swinnerton-Dyer conjecture, which carries a prize of one million dollars. A proof was announced in December 2026 and is being checked ([lesson 36](36-open-problems.html)).

## You used one today

When your browser connects to a secure website, it very likely adds points on an elliptic curve. Adding a point to itself an enormous number of times is quick. Working out how many times it was done, from the answer alone, seems to be hopelessly slow. That gap protects your messages.

::: precise
A smooth projective curve of genus 1 with a chosen rational point has a unique structure of algebraic group with that point as identity. Over the rational numbers the group is finitely generated.
:::

::: quiz
Three points of an elliptic curve lie on a straight line. What is their sum?
- [x] Zero
- [ ] The middle one
> P + Q is the *flip* of the third point, so adding the third point itself cancels it.

Why does this trick not work on a circle?
- [ ] Circles have no tangents
- [x] A line meets a circle only twice, so there is no third point
> Exactly three meetings are needed: two to add and one for the answer. (The circle has its own addition, using angles.)
:::

::: recap
On an elliptic curve, straight lines turn points into something you can add. A finite kit builds all its fraction points.
:::
