---
title: The rungs that are forbidden
part: 3
blurb: The only thing that can be proved about the rung of the line, and a famous mistake.
---
In 1904 mathematicians from all over the world met in Heidelberg. The Hungarian Julius König gave a talk and claimed to have refuted Cantor. All other sessions are said to have been cancelled. Cantor was shaken.

Soon afterwards a gap was found. König had used a helper theorem that does not hold in all cases. But what remained was a real theorem, and it is still the only thing that the usual rules tell us about the rung of the line.

::: demo cx-allowed
Which rungs are possible for the line?
:::

After $ℵ_0, ℵ_1, ℵ_2, …$ comes a rung called {a:$ℵ_ω$}. It is special: you can get there from below in {g:countably many steps}, over the rungs $ℵ_0, ℵ_1, ℵ_2$ and so on. The next rung, $ℵ_{ω+1}$, cannot be reached like that.

::: theorem König’s Theorem (1905)
The {g:line} cannot be put together from {a:countably many} {g:pieces that are all smaller} than itself. So its size is {a:never $ℵ_ω$}.
:::

The proof is a diagonal again. The points of the line are as numerous as endless rows of points. If the line were a union of countably many smaller pieces, then for each place in the row you could choose a point that piece number 1, 2, 3, … has missed. That gives a row that no piece can account for.

What about all other rungs? In lesson 24 we will see that every rung that König does not forbid is really possible.

::: precise
König: $cf(2^κ) > κ$ for infinite $κ$. In particular $cf(c) > ℵ_0$, so $c ≠ ℵ_ω$, since $cf(ℵ_ω) = ℵ_0$. The general form: if $κ_i < λ_i$ for all $i$, then $Σκ_i < Πλ_i$.
:::

::: quiz
Why can the line not have the size $ℵ_ω$?
- [x] $ℵ_ω$ can be reached from below in countably many steps, and the line cannot
- [ ] $ℵ_ω$ is too large
> $ℵ_{ω+1}$ is even larger and still allowed.

What became of König’s proof of 1904?
- [ ] It was right, and CH is false
- [x] It had a gap, but a useful theorem remained
> Mistakes by good mathematicians are often fruitful.
:::

::: recap
The line is not the union of countably many smaller pieces. That excludes the rung $ℵ_ω$, but hardly anything else.
:::
