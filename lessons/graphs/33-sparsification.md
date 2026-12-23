---
title: Throwing away almost everything
part: 6
blurb: How to thin a network without anyone noticing.
---
A network with a million dots may have billions of lines. Most calculations would be far quicker with fewer. Can you remove nearly all the lines and still have a network that *behaves* almost the same?

::: demo sparsify
Keep fewer lines, but make each one stronger. How far do the notes drift?
:::

"Behaves the same" means: for every pattern of numbers on the dots, the roughness from lesson 13 is nearly the same. Then all the notes agree approximately, as do all bottlenecks and all resistances.

::: theorem Spectral Sparsifiers (Batson, Spielman and Srivastava, 2009)
{g:Every network} can be thinned to {a:a constant number of lines per dot}, with suitable strengths, so that {a:every pattern's roughness} changes by only {a:a small percentage}.
:::

Which lines should you keep? Those with high *resistance* (lesson 15), since they are hard to replace. If you pick lines at random with such odds, you already do very well, as Daniel Spielman and Nikhil Srivastava showed.

## A detour that solved another problem

In 1959 Richard Kadison and Isadore Singer asked a question about the foundations of quantum physics. Over the years people found that it was equivalent to questions in many other fields. One version reads: if no line is too important, can you split a network into *two halves*, both of which behave like the whole?

::: theorem The Kadison–Singer Theorem (Marcus, Spielman and Srivastava, 2013)
Yes. If {a:every line has small resistance}, its lines can be divided into {g:two networks} that each behave {a:almost like half of the original}.
:::

The three were computer scientists, and they worked on it for five years. The tool was the polynomials with real zeros from lesson 29.

::: precise
$H$ is an $ε$-sparsifier of $G$ if $(1 - ε)x^TL_Gx ≤ x^TL_Hx ≤ (1 + ε)x^TL_Gx$ for all $x$. $O(n/ε^2)$ weighted edges are enough.
:::

::: quiz
Which lines should you keep above all?
- [x] Those with high resistance
- [ ] Those between dots with many lines
> A line with high resistance has few replacements.

What does thinning have to preserve?
- [ ] The degree of each dot, exactly
- [x] The roughness of every pattern, nearly
> Then notes, bottlenecks and resistances are nearly preserved too.
:::

::: recap
Every network has a thin double that behaves almost the same. The idea led to the solution of a famous old problem.
:::
