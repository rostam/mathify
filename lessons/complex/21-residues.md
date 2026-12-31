---
title: What a pole leaves behind
part: 4
blurb: One number per pole, and every loop is worked out.
---
In lesson 12 something strange remained. Around $1/z$ the sum is $2πi$. Around $1/z^2$ it is 0, though there is a gap here too. What is the difference?

The function {a:$1/z^2$} has an antiderivative, $-1/z$. It comes back to its old value after each round. For $1/z$ the antiderivative is the *logarithm*, and that comes out one floor higher (lesson 10). Among all the powers of $z$, this happens for {a:$1/z$ alone}.

So write the function near a pole as an endless polynomial that may also contain negative powers. Then only *one* term leaves a trace. The number in front of it is called the {a:residue}, what is left over.

::: demo ca-residue
Pull the loop around different poles. The numbers are their residues.
:::

::: theorem The Residue Theorem (Cauchy, 1826)
The integral around a {g:closed loop} is {a:$2πi$ times the sum of the residues} of the {g:poles inside}.
:::

The proof is a picture. Pull the loop tight until it consists of small circles around the poles and of thin corridors between them. The corridors are walked there and back and cancel. The circles give one residue each.

An integral, that is, an endless sum, has now become a short addition. You only look at a few points and forget all the rest of the path.

## How do you find a residue?

Often it is very quick. If the function is a fraction and the pole is simple, take the top, and divide it by the derivative of the bottom. For $1/(z^2 + 1)$ at the point $i$ that is {a:$1/2i$}. Remember this number. In the next lesson we shall need it.

::: precise
$Res(f, a) = c_{-1}$ in the Laurent expansion at $a$. $∮_γ f dz = 2πi ∑ n(γ, a) Res(f, a)$. For a simple pole of $g/h$: $Res = g(a)/h'(a)$. On a compact Riemann surface the residues of a meromorphic differential add up to 0.
:::

::: quiz
A loop goes once around poles with the residues 3 and −1. What is the integral?
- [ ] 2
- [x] $4πi$
- [ ] $2πi$
> 3 − 1 = 2, times $2πi$.

What is the residue of $1/z^2$ at 0?
- [x] 0
- [ ] 1
> There is no term with $1/z$ in it.
:::

::: recap
Each pole has a residue. An integral around a loop is $2πi$ times the sum of the residues inside.
:::
