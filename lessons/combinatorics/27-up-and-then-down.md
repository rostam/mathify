---
title: Up, and then down
part: 5
blurb: How geometry without a space solved a question that was 40 years old.
---
Look at the row 1, 4, 6, 4, 1. It rises to a peak and then falls. So do the paths of lesson 6. And so do the numbers in the formula that counts the colourings of a network, which you may know from the [course on graph theory](graph-27-chromatic-polynomial.html).

::: demo ac-peak
Choose a network. How close does it come to breaking the rule?
:::

There is a sharper version of this: the square of each number is {a:at least as large as the product of its two neighbours}. Such rows are called {a:log-concave}. They can never go down and then up again.

It appears so often that there must be a reason. Ronald Read guessed it in 1968 for colourings, and Gian-Carlo Rota and others guessed it for all matroids. Proofs were missing.

::: theorem The Theorem of Adiprasito, Huh and Katz (2015)
For {g:every matroid}, the numbers in its {a:characteristic polynomial}, without signs, are {a:log-concave}: they rise to a peak and then fall.
:::

June Huh solved the case of networks in 2010, as a student. He found spaces whose geometry contains these numbers. In geometry one knows such inequalities, for example this one: of all shapes with the same edge, the circle has the largest area.

But most matroids have no such space! Together with Karim Adiprasito and Eric Katz, Huh built only the *algebra* that a space would have, directly from the matroid. Then they showed that it obeys the same laws. It is like a shadow without a body. In 2022 Huh received the Fields Medal for this.

And then it turned out that for some of these questions there is an easier way. Petter Brändén and Huh, and independently Nima Anari and colleagues, found a kind of polynomial with which one can prove a strong version of a further conjecture by John Mason in a few pages.

::: precise
The Chow ring of a matroid satisfies Poincaré duality, hard Lefschetz and the Hodge–Riemann relations, and the last imply log-concavity of the reduced characteristic polynomial. Mason’s strong conjecture says that $I_k/C(n, k)$ is log-concave. It was proved with Lorentzian, or completely log-concave, polynomials in 2018 and 2019.
:::

::: quiz
Which row is log-concave?
- [x] 1, 3, 4, 2
- [ ] 1, 1, 4, 2
> In the second one 1 · 1 is smaller than 1 · 4.

What was the difficulty with matroids?
- [x] Most of them have no space belonging to them
- [ ] They are too small
> So the algebra had to be built without a space.
:::

::: recap
Many rows of numbers in counting rise and then fall. For matroids this was proved by building the algebra of a space that does not exist.
:::
