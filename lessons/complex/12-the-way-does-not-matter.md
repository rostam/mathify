---
title: The way does not matter
part: 3
blurb: The theorem on which the whole field stands.
---
Walk along a closed path, back to where you started, and add up as in the last lesson. For a holomorphic function something astonishing comes out: *nothing*.

::: demo ca-cauchy
Pull the loop into any form. Then try 1/z.
:::

::: theorem Cauchy’s Theorem (1825)
If a function is {a:holomorphic everywhere inside} a {g:closed path}, then its integral along the path is {a:0}.
:::

It does not matter how wild the path is. You may pull it like a rubber band. The sum does not change, as long as you do not pull the band over a {g:gap}, a point where the function has no value. From this it follows that two ways with the same start and end give the same result, if there is no gap between them.

## Why it is true

Fill the inside with a fine net of small squares. Walk around each square, always to the left. Every inner line is then used twice, once there and once back. All that cancels, and only the outer path is left. So the whole sum is the sum over all small squares.

And in a tiny square the function is almost simple: a constant plus a multiple of $z$. Both have an antiderivative, so the sum around the square is almost zero. The errors are so small that all together they still vanish as the net becomes finer. Édouard Goursat worked this out in 1884. It needs only the one demand from lesson 7.

## And 1/z?

At zero there is a gap. Go around it, and you do not get 0 but {a:$2πi$}, for every loop, large or small. Remember this number. It is the most important one in the whole course.

::: precise
Let $U$ be open, $f$ holomorphic on $U$, and $γ$ a closed path that is null-homotopic in $U$. Then $∮_γ f dz = 0$. On a simply connected domain every holomorphic function has an antiderivative. Conversely, a continuous function whose integrals over all closed triangles vanish is holomorphic (Morera, 1886).
:::

::: quiz
When may you pull a path without changing the sum?
- [ ] Always
- [x] As long as you do not cross a gap
> Between the old and the new path the function has to be holomorphic.

In the net of squares, why do the inner lines contribute nothing?
- [x] Each is walked once there and once back
- [ ] They are too short
> The two directions cancel exactly.
:::

::: recap
Around a closed path a holomorphic function adds up to zero if it has no gap inside. So you may move paths freely.
:::
