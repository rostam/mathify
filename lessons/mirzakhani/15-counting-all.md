---
title: Counting all tight loops
part: 4
blurb: What was known before her: loops grow as fast as interest on interest.
---
Now for the second big question. Take a saddle surface and a length $L$. How many {g:closed geodesics} are there with length at most $L$, if they *may* cross themselves?

::: demo growth
Raise the length. Compare all loops with simple loops.
:::

::: theorem The Prime Geodesic Theorem (Huber, Selberg, Margulis)
On {g:every closed saddle surface} the number of {g:closed geodesics} up to length $L$ is about {a:$e^L/L$}.
:::

The number $e$ is about 2.718. So with each extra unit of length, the number is multiplied by almost 3. That is explosive growth. At $L = 20$ there are already more than 20 million.

## Two remarkable things

**The shape does not matter.** Fat or thin, two holes or two hundred: the formula is the same.

**It looks like prime numbers.** The number of primes up to $x$ is about $x$ divided by its logarithm. Put $x = e^L$, and you have the formula above. Tight loops are, so to speak, the prime numbers of a surface.

## What about simple loops?

Nearly all of these loops are hopelessly tangled. The {g:simple} ones get lost among them. Their number grows much more slowly, but for a long time nobody knew exactly how. Igor Rivin showed in 2001 what the size is, up to a factor. The exact law was missing. The usual tools of the trade see all loops at once, and cannot tell whether one crosses itself.

::: precise
Huber (1959): the number of oriented primitive closed geodesics of length at most $L$ is asymptotic to $e^L/L$. Margulis generalized this to variable negative curvature. Rivin (2001): simple ones are bounded above and below by multiples of $L^{6g-6}$.
:::

::: quiz
You allow loops that are longer by one unit. What happens to the number of all tight loops?
- [x] It nearly triples
- [ ] It grows by one
> It is multiplied by about e, or 2.718.

What does the number of all tight loops depend on, for large lengths?
- [x] Only on the length L
- [ ] On the number of holes
> The formula is the same for all closed saddle surfaces.
:::

::: recap
All tight loops together grow explosively, in the same way on each surface. Simple loops are rare, and their law was unknown.
:::
