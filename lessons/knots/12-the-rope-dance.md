---
title: The rope dance
part: 2
blurb: Four people, two ropes, and a tangle that is a fraction.
---
Four people hold the ends of two ropes. There are only two commands:

- **Twist.** The two on the right swap places.
- **Turn.** Everyone moves on by a quarter turn.

::: demo kt-tangle
Twist and turn at will. Then try to untangle the ropes again, using only these two commands.
:::

The ropes soon get hopelessly tangled. But John Conway discovered that the tangle *is a number*. In the beginning it is {a:0}. A twist adds {a:1}. A turn makes {a:$x$} into {a:$-1/x$}. That is all!

So you undo the ropes by calculating. If the number is negative, twist. If it is positive, turn. After finitely many steps you are at 0, and the ropes are free. It is a wonderful trick for a school class.

::: theorem Conway’s Theorem (1970)
Two {g:rational tangles} are the same exactly if their {a:fractions} are equal.
:::

That is very rare in topology: a *complete* answer by a simple number. Behind the untangling is the method with which Euclid found common divisors over 2,000 years ago.

If you join the ends, you get a knot, and thus a large family of knots with fractions. All knots with up to seven crossings belong to it. The figure-eight knot has the fraction 5/2, the trefoil 3. And the numerator is precisely the colour number from lesson 7!

Biologists use this too. Certain enzymes cut and rejoin DNA. By looking at which knots arise, one can calculate with tangles what the enzyme did.

::: precise
Rational tangles are classified by $ℚ ∪ {∞}$. Closures are the 2-bridge knots $K(p/q)$; $K(p/q) = K(p'/q')$ if and only if $p = p'$ and $q' ≡ q^{±1}$ mod $p$ (Schubert, 1956). The double branched cover of $K(p/q)$ is the lens space $L(p, q)$.
:::

::: quiz
The tangle has the number 2. What is it after a turn?
- [x] −1/2
- [ ] 3
> A turn makes x into −1/x. A twist would give 3.

What is special about rational tangles?
- [ ] They cannot be untangled
- [x] A single fraction describes them completely
> Equal fractions mean equal tangles, and the other way round.
:::

::: recap
Twisting and turning two ropes is calculating with fractions. The fraction describes the tangle completely.
:::
