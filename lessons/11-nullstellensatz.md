---
title: The Nullstellensatz
part: 3
blurb: The theorem that makes the dictionary trustworthy.
---
The name is German for "theorem about the places of zeros". Hilbert proved it in 1893, and it is the hinge of the entire subject.

A dictionary is only useful if you can translate back. Given a {g:shape}, can we recover its {a:equations}? Try to find out what gets lost.

::: demo same
Go through these equations. Which ones draw the same picture?
:::

You have found the two things that could go wrong.

**Powers are invisible.** $x = 0$ and $x^2 = 0$ draw the same line. The picture cannot tell you which one it came from.

**Ordinary numbers have gaps.** $x^2 + 1 = 0$ draws nothing at all, although the equation is perfectly reasonable.

The Nullstellensatz says that with complex numbers, the first problem is the *only* one.

::: theorem Hilbert’s Nullstellensatz
Use complex numbers. If a polynomial $f$ is zero at every point of a {g:shape}, then some {a:power of $f$} follows from the equations of that shape.
:::

Think about what this says. On the left is a fact about infinitely many points. On the right is a finite calculation with symbols. The theorem says that anything true in the picture has a reason in the algebra, up to a power.

## The version about empty shapes

There is a sharper way to feel it. Suppose a system of equations has no solution at all, even among the complex numbers. How could you *prove* that to someone?

You could look for a contradiction: combine the equations until you reach $1 = 0$. The theorem says this always works. **If a system has no complex solution, then its equations can be combined to give $1 = 0$.** No impossible system can hide its impossibility.

For example, $x = 0$ and $xy = 1$ cannot both be true. Multiply the first by $y$ to get $xy = 0$, subtract it from the second, and there it is: $0 = 1$.

::: precise
Let $K$ be algebraically closed and $J$ an ideal in $K[x_1, …, x_n]$. Then $I(V(J)) = √J$, the set of polynomials with some power in $J$. So varieties correspond one-to-one with *radical* ideals, those that already contain every such $f$. Points correspond to maximal ideals.
:::

## The dictionary so far

- {g:Shape} and {a:radical ideal} (one that has no missing powers)
- {g:Single point} and {a:maximal ideal} (as big as possible without being everything)
- {g:Empty shape} and {a:the ideal containing 1}

::: quiz
A system of polynomial equations has no complex solutions. What can you always do?
- [x] Combine the equations to reach $1 = 0$
- [ ] Find a solution using fractions
> That is the empty-shape version of the Nullstellensatz.

Why does the theorem need complex numbers?
- [ ] They make calculations shorter
- [x] With ordinary numbers, $x^2 + 1 = 0$ draws nothing even though it contains no contradiction
> There is no way to combine it into $1 = 0$, because it is not impossible. Its solutions are just out of view.
:::

::: recap
Over the complex numbers, shapes and equations determine each other. The only thing a picture forgets is powers.
:::
