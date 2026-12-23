---
title: Taking away one dot
part: 2
blurb: A simple squeeze that settled a thirty-year-old puzzle.
---
Remove one dot from a network, together with its lines. How do the notes change? They cannot jump about. Each new eigenvalue is caught between two neighbouring old ones.

::: demo interlace
Choose the dot to remove. Compare the upper and the lower row.
:::

::: theorem The Interlacing Theorem
Remove {g:one dot} from a network. The {a:new eigenvalues lie between the old ones}: first old, then new, then old, then new, all the way along.
:::

## A tiny proof of a big fact

This squeeze looks modest, but it is a powerful tool. If a large network contains a certain small one, their spectra must fit together. So you can show that something is *not* there without searching.

In 2019 Hao Huang used it to settle a question that computer scientists had asked for almost thirty years. Think of the corners of a cube, in any dimension $n$. You select a little more than half of them.

::: theorem Huang’s Theorem (2019)
Select {a:more than half} of the corners of an {g:$n$-dimensional cube}. Then some selected corner has {a:at least $√n$} selected neighbours.
:::

It follows that several ways of measuring how sensitive a computer function is are really the same. The proof fits on one page. Huang put plus and minus signs into the table of the cube, so that its eigenvalues become just $√n$ and $-√n$. Then he removed almost half of the dots and used interlacing.

::: precise
If $B$ is a principal submatrix of size $m$ of a symmetric $n × n$ matrix $A$, then $λ_i(A) ≥ λ_i(B) ≥ λ_{n-m+i}(A)$.
:::

::: quiz
A network has eigenvalues 3, 1 and −2 among others, next to each other in this order. You remove one dot. Where can the new eigenvalue between the first two be?
- [x] Anywhere from 1 to 3
- [ ] It could be 5
> It is trapped between its old neighbours.

What was new in Huang's proof?
- [x] He used a table with plus and minus signs
- [ ] He used a very large computer
> With the right signs the spectrum becomes very simple.
:::

::: recap
Remove a dot, and the new notes lie between the old ones. This squeeze can prove surprisingly much.
:::
