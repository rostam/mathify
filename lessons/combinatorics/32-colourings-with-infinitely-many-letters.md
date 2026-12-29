---
title: Colouring with infinitely many letters
part: 6
blurb: A question from 1993, and how it was answered in 2024.
---
Colour the dots of a network so that neighbours differ. The [chromatic polynomial](graph-27-chromatic-polynomial.html) counts how many ways there are. In 1995 Richard Stanley wanted to know more: not only *how many*, but also {a:how often each colour is used}.

So for each colour he took a letter and wrote down a product for every colouring. Added up, this gives a {a:chromatic symmetric function}. It does not matter what the colours are called, so everything from part 4 can be used.

::: demo ac-stable
Two trees with six dots. In how many ways can you split the dots into groups without neighbours?
:::

All trees with six dots have the same chromatic polynomial. With Stanley’s function they can be told apart. Is that so for *all* trees? By computer it has been checked for all trees with up to {a:29} dots. A proof is missing.

## Only plus signs

You can write every symmetric function with the building blocks $e_1, e_2, …$ of lesson 17. Which networks need {a:only plus signs}? A star with three rays needs a minus. But for one kind of network it always seemed to work without. Take intervals on a line, such as meetings during a day, all {g:equally long}, and join two if they overlap.

::: theorem The Stanley–Stembridge Conjecture (Hikita, 2024)
For {g:networks of overlapping intervals of equal length}, the {a:chromatic symmetric function} written in the building blocks $e$ has {a:only plus signs}.
:::

Stanley and John Stembridge had asked this in 1993, in an even broader form. Mathieu Guay-Paquet had shown that these networks are enough. For three decades the question drove a whole branch of the field and led deep into geometry. In October 2024 Tatsuyuki Hikita put a proof online that surprised the experts, for it is quite elementary. He writes the numbers as {a:probabilities}: you fill a tableau box by box at random, with cleverly chosen chances. Probabilities are never negative!

So in the end the answer was found with the favourite toy: numbers in boxes.

::: precise
$X_G = ∑ x_{κ(1)}…x_{κ(n)}$ over proper colourings $κ$. For the claw, $X = e_{211} - 2e_{22} + 5e_{31} + 4e_4$. The conjecture concerns incomparability graphs of $(3 + 1)$-free posets. By Guay-Paquet (2013) it reduces to unit interval graphs. Shareshian and Wachs conjectured a stronger version with a variable $q$. OpenAI announced a proof of it in September 2026, with a computer check in Lean. We have found no review by outside experts.
:::

::: quiz
What does Stanley’s function know that the chromatic polynomial does not?
- [x] How often each colour is used
- [ ] How many colourings there are
> The number of colourings is known to both.

How did Hikita show that there are only plus signs?
- [x] He wrote the numbers as probabilities
- [ ] By checking all networks on a computer
> Something that is a probability cannot be negative.
:::

::: recap
Stanley’s function records how often each colour is used. In 2024 it was proved that for overlapping equal intervals it needs only plus signs.
:::
