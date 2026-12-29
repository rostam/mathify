---
title: The dial turned round the circle
part: 2
blurb: A formula for area suddenly knows about symmetry.
---
Remember the dial $q$ from lesson 6. It counted paths by area and gave the plain number for $q = 1$. What happens if you put in $q = -1$? There is no such thing as “minus one area”. And yet the result makes sense.

::: demo ac-sieve
Six beads, some of them pink. Turn the ring and compare the two bold numbers.
:::

Take a ring with six beads, two of them pink. There are 15 ways. The matching polynomial is $1 + q + 2q^2 + 2q^3 + 3q^4 + 2q^5 + 2q^6 + q^7 + q^8$. For $q = 1$ it gives 15. For {a:$q = -1$} it gives {a:3}. And exactly {g:3} of the patterns look the same after half a turn!

It also works with the other turns. For this one needs *complex numbers*. They lie in a plane, and multiplying by one of them can mean a turn: $-1$ is a half turn, $i$ is a quarter turn. For a turn by 60 degrees, put in the number that stands for 60 degrees.

::: theorem Cyclic Sieving (Reiner, Stanton and White, 2004)
Put the {a:number that stands for a turn} into the {a:polynomial $q$ of the paths}. The result is the number of {g:patterns that this turn leaves unchanged}.
:::

Nobody expected this. The polynomial was made for area, and there is no ring in it at all. John Stembridge had found the case $q = -1$ in the 1990s. Then three mathematicians in Minneapolis noticed that this was only one position on a dial that goes all the way round.

Since then the phenomenon has been found in dozens of places: in polygons cut into triangles, in tableaux, in networks. Often there is a short proof using the symmetries of a space. But again and again somebody finds a new case first and explains it only years later.

::: precise
Let $C = ⟨c⟩$ be cyclic of order $n$ acting on $X$, and $X(q)$ a polynomial. The triple $(X, X(q), C)$ exhibits the cyclic sieving phenomenon if $X(ω^d)$ is the number of elements of $X$ fixed by $c^d$, for $ω = e^{2πi/n}$ and all $d$. For $k$-subsets of $ℤ/n$, the Gaussian binomial $X(q)$ does this.
:::

::: quiz
What does $q = -1$ stand for here?
- [x] Half a turn
- [ ] A negative area
> On the circle of the complex numbers, −1 lies exactly opposite 1.

What is surprising about it?
- [x] A formula made for area knows how many patterns are symmetric
- [ ] That there are patterns with symmetry
> The two have nothing to do with each other at first sight.
:::

::: recap
Put numbers from the circle into the formula with $q$, and it counts the patterns that a turn leaves unchanged.
:::
