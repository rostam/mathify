---
title: Patterns in balance
part: 2
blurb: The most important idea of the course, played with numbers on dots.
---
Write a number on each dot of a network. Now each dot looks at its neighbours and adds up their numbers. Usually the result is a mess.

But for certain special patterns something remarkable happens. Every dot finds that the sum of its neighbours is *the same multiple* of its own number. The pattern is in balance.

::: demo pattern
Choose a pattern. Check the rule at one dot: neighbours added up, compared with its own number.
:::

The pattern is called an {a:eigenvector}, and the multiple is its {a:eigenvalue}. The German word *eigen* means "own": these are the network's own patterns and own numbers.

A guitar string is a good comparison. It can swing in many ways, but there are a few pure ones, in which every point moves in step. They make the pure notes. A network has pure notes too.

::: theorem The Spectral Theorem, for networks
A network with $n$ dots has {a:$n$ eigenvalues}, all of them {a:ordinary real numbers}, and $n$ patterns that go with them. {a:Every} way of writing numbers on the dots is a {a:mixture} of these patterns.
:::

The list of all eigenvalues is called the {a:spectrum}.

## Why this is so useful

If you shuffle the names of the dots, the spectrum stays the same. So it belongs to the network and not to our numbering. That is what we were looking for in lesson 2.

It also makes repeated steps easy. For a pure pattern, "add up your neighbours" just means "multiply by a number". Doing it a hundred times means multiplying a hundred times.

::: precise
$Av = λv$ with $v ≠ 0$. Since $A$ is real and symmetric, it has an orthonormal basis of eigenvectors, and all $λ$ are real.
:::

::: quiz
All dots of a triangle carry the number 1. What is the eigenvalue?
- [x] 2
- [ ] 1
> Each dot has two neighbours, and 1 + 1 is twice its own number.

What happens to the spectrum if you rename the dots?
- [x] Nothing
- [ ] It is shuffled in a new way
> The names do not matter for the rule "add up your neighbours".
:::

::: recap
An eigenvector is a pattern in which each dot's neighbours add up to the same multiple of its own number. The multiples are the network's notes.
:::
