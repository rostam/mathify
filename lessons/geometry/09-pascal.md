---
title: Pascal’s mystic hexagon
part: 2
blurb: A sixteen-year-old’s surprise, and how Bézout explains it.
---
In 1639 Blaise Pascal, then sixteen, found something so striking that he called it the mystic hexagram.

Put six points anywhere on a {g:circle or an ellipse}. Join them in any order to make a six-sided figure. Extend opposite sides until they meet. You get three meeting points.

::: demo pascal
Drag the white points anywhere on the ellipse. Watch the three yellow dots.
:::

::: theorem Pascal’s Theorem
If the corners of a hexagon lie on a {g:conic}, then the three points where opposite sides meet lie on {g:one straight line}.
:::

If two opposite sides are parallel, they meet on the horizon, and the theorem still holds. This is lesson 6 paying off.

## Why it is true

The proof uses only Bézout's count, and it is a real piece of algebraic geometry.

1. Colour the six sides alternately red and blue. The three red lines multiplied together make one cubic curve. So do the three blue lines.
2. The red cubic and the blue cubic meet in 3 × 3 = 9 points. Six are the corners of the hexagon. The other three are our yellow dots.
3. Mix the red and blue equations: red plus some amount of blue. Every mixture is a cubic that still passes through all nine points.
4. Choose any seventh point on the ellipse, and pick the amount so that the mixture passes through it too.
5. That mixture now meets the ellipse in at least 7 points. Bézout allows only 3 × 2 = 6. The only way out is his exception: the ellipse must be a whole piece of the mixture.
6. A cubic that contains a conic has degree 1 left over: a straight line. The three yellow dots are on the mixture but not on the ellipse. So they are all on that line.

The line was never drawn by anyone. It was forced to exist by counting.

::: quiz
What happens if you use a hyperbola in place of the ellipse?
- [x] The theorem still works
- [ ] The three points form a triangle
> Pascal's theorem holds for every conic. In the projective plane they are all the same kind of curve.

Why did the proof need a seventh point?
- [ ] Hexagons secretly have seven corners
- [x] To break Bézout's limit of six and force the curves to share a piece
> A cubic and a conic that share no piece meet exactly six times. Seven is one too many.
:::

::: recap
Counting alone can force points onto a line. Pascal's theorem is Bézout's theorem in action.
:::
