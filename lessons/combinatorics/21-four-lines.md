---
title: Lines that touch four lines
part: 4
blurb: A question from the 1870s, and the boxes that answer it.
---
Four lines float in space, at random. Is there a line that touches *all four*? And how many are there?

::: demo ac-fourlines
Three pink lines and a black one. Turn the picture and move the black line.
:::

The answer is {a:two}. You can see it: the lines that touch all three pink ones form a curved surface, shaped like a cooling tower. The black line pierces it in two places. Through each of them runs one line of the family. (Sometimes the black line misses the surface. Then the solutions exist only with complex numbers.)

In the 1870s Hermann Schubert developed a way of calculating such answers. He treated *conditions* like numbers: “touches line 1” times “touches line 2” means that both hold. With this he found bold results, but nobody knew exactly why it was allowed. David Hilbert put this question on his famous list in 1900, as number 15.

::: theorem Schubert Calculus
{g:Conditions on lines and planes} are multiplied like {a:Schur polynomials}. Each condition is a {g:shape}, and {a:Littlewood and Richardson’s rule} counts the solutions.
:::

“Touches a line” is the shape with one box. All lines in space fit into a frame of 2 by 2 boxes. So the question is: in how many ways can you fill the frame box by box, with one box for each of the four conditions? These are {g:standard tableaux} of the shape 2 + 2, and there are two!

And it goes on. In a space with one more dimension, take six planes at random. How many lines meet all six? The frame has 2 rows of 3, and there are 5 tableaux. Then 14, then 42: the {a:Catalan numbers} once again.

You can read more about counting with geometry in the [course on algebraic geometry](20-twenty-seven-lines.html).

::: precise
The cohomology ring of the Grassmannian $Gr(k, n)$ has the Schubert classes $σ_λ$ for $λ$ in the $k × (n - k)$ box as a basis, with $σ_μ σ_ν = ∑ c^λ_{μν} σ_λ$. The degree of $Gr(k, n)$ in the Plücker embedding is the number of standard tableaux of the rectangle.
:::

::: quiz
Why are there *two* lines?
- [x] The fourth line pierces the surface of the others in two points
- [ ] Because space has two sides
> In the language of boxes: the shape 2 + 2 has two standard tableaux.

What did Schubert lack?
- [x] A reason why his calculations were allowed
- [ ] Correct results
> The foundations were laid only in the 20th century.
:::

::: recap
Conditions on lines can be multiplied like shapes. So filling boxes tells you that two lines touch four given ones.
:::
