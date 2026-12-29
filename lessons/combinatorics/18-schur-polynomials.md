---
title: Schur polynomials
part: 4
blurb: Fill the boxes once more, this time with repetitions.
---
Fill a shape with the numbers 1, 2 and 3. This time numbers may repeat: in the rows they must *not fall*, in the columns they must *rise*. For each filling write down a product: an $x$ for every 1, a $y$ for every 2, a $z$ for every 3.

::: demo ac-schur
Go through the fillings. The map shows how often each product occurs.
:::

Add up all the products. The result is the {a:Schur polynomial} of the shape. For 2 + 1 it has 8 terms:

$$x^2y + x^2z + xy^2 + y^2z + xz^2 + yz^2 + 2xyz$$

::: theorem Schur Polynomials are Fair
The {a:Schur polynomial} of any {g:shape} is {a:symmetric}: it does not matter which letter is called $x$, $y$ or $z$.
:::

This is a surprise! The rule for filling treats 1 and 3 quite differently. The 1 likes to stand at the top left, the 3 at the bottom right. And yet at the end there are just as many fillings with two 1s and one 3 as with two 3s and one 1.

A proof with a pairing was found by Edward Bender and Donald Knuth in 1972. To exchange 1 and 2, look only at those 1s and 2s that are *not* directly above each other. In each row there is a stretch of them, such as 1 1 1 2. Turn it into 1 2 2 2. Every filling gets a partner, and the numbers of 1s and 2s have swapped.

Why are these polynomials better than the others? Because they are the true shadows of symmetry. The ways of turning a space with three dimensions, stretching included, also have building blocks. Each of them belongs to a shape, and its Schur polynomial says how it acts. The hexagonal map in the demo was drawn by physicists in the 1960s, when they sorted new particles. The one for 2 + 1, with a 2 in the middle, is called the *eightfold way*. From it Murray Gell-Mann came to the idea of quarks.

::: precise
$s_λ = ∑ x^T$ over semistandard tableaux of shape $λ$. In $n$ variables it is the quotient of alternants $det(x_i^{λ_j + n - j})/det(x_i^{n - j})$ and the character of the irreducible polynomial representation of $GL_n(ℂ)$ of highest weight $λ$.
:::

::: quiz
What is allowed in a row here?
- [x] 1 1 3
- [ ] 2 1 3
> Rows may repeat numbers but must not fall. In columns they must really rise.

What is surprising about the Schur polynomials?
- [x] They are symmetric, although the rule for filling is not
- [ ] They have whole numbers
> 1, 2 and 3 play different roles when filling, but not in the result.
:::

::: recap
A Schur polynomial adds up all fillings of a shape with repeated numbers. It is symmetric and describes the building blocks of the turns of a space.
:::
