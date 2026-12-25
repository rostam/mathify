---
title: The list that cannot be complete
part: 2
blurb: Cantor’s most beautiful proof takes five lines.
---
Now for the points on a line. Each point between 0 and 1 is a {g:number with endless decimals}, such as 0.4142135…. Suppose someone claims: "I have a list of all of them." Cantor answers: "Then I will show you one that you have forgotten."

::: demo cx-diagonal
Whatever the list looks like, the number at the bottom is missing from it. Check it row by row.
:::

This is how he builds it. Go down the {g:diagonal}: take the first digit of the first number, the second digit of the second, and so on. *Change each of these digits.* The result is a new number.

- It is not the first number, because the first digit is different.
- It is not the second number, because the second digit is different.
- And so on for every row.

So it is not in the list. And that holds for *every* list. If you add the missing number, the same trick finds another one.

::: theorem Cantor’s Theorem on the line (1874)
The {g:points of a line} cannot be written as a list. There are {a:more} of them than whole numbers.
:::

Cantor first proved this in 1873 in a different way and published it in 1874. The diagonal is from 1891. It has become one of the most important tools of all: Gödel and Turing used it to find the limits of proofs and computers.

The size of the line has a name too: the {g:continuum}, with the sign {a:$c$}.

::: precise
$ℝ$ is uncountable. Given a sequence of reals in $(0, 1)$, let the $n$th digit of $y$ be 5 if the $n$th digit of $x_n$ is not 5, and 6 otherwise. Then $y ≠ x_n$ for all $n$. Avoiding 0 and 9 takes care of double expansions such as 0.4999… = 0.5.
:::

::: quiz
Why is the new number not in row 100?
- [x] It differs from it in the 100th digit
- [ ] It is too long
> That is exactly how it was built.

What happens if you put the missing number at the top of the list?
- [ ] Then the list is complete
- [x] The new list has a new diagonal, and again a number is missing
> The argument works for every list, including the repaired one.
:::

::: recap
Change every digit on the diagonal, and you get a number that is not in the list. So no list contains all points of a line.
:::
