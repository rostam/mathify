---
title: Loops that never cross themselves
part: 1
blurb: The simple loops, the main characters of her most famous theorem.
---
Some loops cross themselves, like the figure 8. Others never do. Those are called {g:simple}. A rubber band around your wrist is simple. A tangled one is not.

Start on a torus, made from a square with opposite sides glued. A loop goes $p$ times across and $q$ times up.

::: demo slopes
Choose p and q. When is it a single loop without crossings?
:::

::: theorem Simple loops on a torus
There is a {g:simple loop} that goes $p$ times across and $q$ times up {a:exactly when no number greater than 1 divides both} $p$ and $q$.
:::

So on a torus, simple loops are the same as {a:fractions in lowest terms}. A question about rubber bands has become a question about whole numbers. Keep this in mind. It is the model for everything in part 4.

## Two kinds on the pretzel

On a surface with two holes there are essentially two kinds of simple loops:

- {g:Non-separating}: cut along it, and the surface stays in one piece. For example, a band around one arm of the pretzel.
- {g:Separating}: cut along it, and you get two pieces. For example, the band around the middle.

Of each kind there are infinitely many, winding around in ever more complicated ways. Mirzakhani was able to say *how often* each kind occurs. The answer will come in lesson 18.

::: precise
Two simple closed curves are of the same type if a homeomorphism of the surface takes one to the other. In genus $g$ there are $1 + ⌊g/2⌋$ types: one non-separating, and one for each way of splitting the genus.
:::

::: quiz
Is there a simple loop that goes 4 times across and 6 times up?
- [ ] Yes
- [x] No
> Both are divisible by 2. You get two copies of the loop 2 across and 3 up.

You cut along a loop, and the surface stays in one piece. What kind of loop was it?
- [x] Non-separating
- [ ] Separating
> Around an arm of the pretzel, for example.
:::

::: recap
Simple loops never cross themselves. On a torus they are the fractions in lowest terms, and on other surfaces they come in a few types.
:::
