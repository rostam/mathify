---
title: Three pictures, one number
part: 1
blurb: How to count something without counting it.
---
Draw a mountain range with three strokes up and three strokes down that never dips below the ground. There are five of them. Now write three pairs of brackets that open and close properly. Again five. Now cut a pentagon into triangles from corner to corner. Five once more!

::: demo ac-trio
Change the size, then go through the list. The three pictures always change together.
:::

Is that a coincidence? No. An upstroke is an opening bracket, and a downstroke is a closing one. So each mountain range *is* a row of brackets, written differently. With the triangles you have to look a little longer, but the same is true.

Such a perfect pairing is called a {g:bijection}: every thing on the left has exactly one partner on the right, and nobody is left over.

::: theorem The Principle of Pairing
If the {g:things in two collections} can be paired off with nothing left over, then both have {a:the same number}.
:::

That sounds too simple to be useful. But it is the most honest kind of proof in this course. It does not only say *that* two numbers are equal, it also shows *why*.

**Algebraic combinatorics** asks: how many are there, and what is behind the number? It uses two tools. One is pairing. The other is algebra: formulas, symmetries and tables that count on their own. Often a question about pictures has an answer that only algebra can find. And just as often a question from algebra or physics is solved by filling boxes with numbers. This is the subject’s favourite toy, and you will meet it in part 3.

::: precise
A bijection $f: A → B$ of finite sets shows $|A| = |B|$. Dyck paths of length $2n$, balanced bracket words with $n$ pairs and triangulations of a convex polygon with $n + 2$ corners are all counted by the Catalan number $C_n$.
:::

::: quiz
What does a perfect pairing prove?
- [x] That two collections have the same number of things
- [ ] That the things look the same
> A mountain range and a cut pentagon look quite different. Only their number agrees.

What is an upstroke of the mountain range in the row of brackets?
- [x] An opening bracket
- [ ] A closing bracket
> Never dipping below the ground means: no bracket closes before it was opened.
:::

::: recap
If two collections can be paired off perfectly, they have the same number of things. Algebraic combinatorics looks for such pairings and for the algebra behind them.
:::
