---
title: The dollar game
part: 5
blurb: Lend, borrow, and meet a theorem from another world.
---
Each dot of a network has some dollars, or some debt. There is just one kind of move: a dot gives *one dollar along each of its lines*. Or the reverse: it takes one from every neighbour.

Can you get everyone out of debt?

::: demo chips
Choose a dot to give. Try to get rid of all debts.
:::

The total amount never changes. So if it is negative, you have no chance. But what if it is zero, or positive?

::: theorem Enough money always wins
Let $g$ be the {a:number of lines minus the number of dots plus one}. If the {a:total is at least $g$}, the game on a {g:network in one piece} can {a:always be won}.
:::

Here $g$ counts the independent loops of the network.

## How many different games?

Two distributions count as the same if you can get from one to the other. How many truly different ones are there with total zero? They form a {a:group}, and we have met its size.

::: theorem The group of the game
The number of {a:truly different positions} with total zero is the {a:number of spanning trees} of the network.
:::

## A visitor from geometry

In the [algebraic geometry course](19-riemann-roch.html) there is a famous formula by Riemann and Roch about functions on a surface with $g$ holes. In 2007 Matthew Baker and Serguei Norine found that it holds for networks too, word for word. Holes become loops, poles become dollars, and functions become sequences of moves.

::: theorem Riemann–Roch for Networks (Baker and Norine, 2007)
Let the {a:rank} of a position say how many dollars someone may {g:take away anywhere} so that the game can still be won. Then {a:rank − rank of the opposite position = total − g + 1}.
:::

So a network behaves like a very simple curve. This is now used in both directions: theorems about curves are proved by playing with dollars on a network.

::: precise
A move adds a column of $-L$. Divisors of degree 0 modulo the image of $L$ form the Jacobian, of order $τ(G)$. Baker–Norine: $r(D) - r(K - D) = deg D - g + 1$, with $K = ∑(deg v - 2)v$.
:::

::: quiz
On a tree, when can the game be won?
- [x] Whenever the total is not negative
- [ ] Only if nobody has debts at the start
> A tree has no loops, so g = 0.

What stays the same with every move?
- [x] The total amount of money
- [ ] The amount at each dot
> What one gives, the others receive.
:::

::: recap
A simple game with dollars hides the Laplacian, spanning trees and a theorem of Riemann and Roch.
:::
