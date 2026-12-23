---
title: Messages that repair themselves
part: 4
blurb: The cube, distance and error-correcting codes.
---
A message made of zeros and ones is sent, and on the way one digit is flipped. Can the receiver notice? Can they even *repair* it?

Think of each word of 7 digits as a dot. Join two dots if they differ in one digit. The result is a {g:7-dimensional cube} with 128 dots. A flipped digit is one step along a line.

So choose code words that are *at least three steps apart*. After one mistake you are still closer to the right word than to any other.

::: demo hamming
Choose a message, then damage one digit.
:::

::: theorem The Hamming Code (1950)
Among the {a:128} words of 7 digits there are {a:16 code words} that are pairwise {g:at least three steps apart}. Each word is a code word or {g:exactly one step} from {a:exactly one} code word.
:::

Nothing is wasted: 16 × 8 = 128. Richard Hamming invented it because the computer at his workplace stopped at every reading error over the weekend.

## Why networks help

How many code words can there be at most, if they must be far apart? This is a question about the network: pick as many dots as possible with none too close. The cube is so regular that the spectrum gives excellent limits.

::: theorem Delsarte’s Bound (1973)
In a {g:network that looks the same at every distance}, the {a:size of a code} is limited by a {a:simple system of inequalities} that comes from the eigenvalues.
:::

Networks of this kind are called *distance-regular*. The method was later carried over to a famous problem: how densely can balls be packed? In 2016 Maryna Viazovska used it to solve the problem in dimension 8, and received the Fields Medal in 2022.

Codes like these are at work in memory chips, in mobile phones and in signals from space probes.

::: precise
In an association scheme with eigenmatrix $Q$, the distance distribution $a$ of a code satisfies $aQ ≥ 0$. Maximizing the sum of the $a_i$ is the linear programming bound.
:::

::: quiz
Two code words differ in three digits. How many mistakes can be repaired safely?
- [x] One
- [ ] Two
> After two mistakes you may already be closer to the wrong word.

Why is the Hamming code called perfect?
- [ ] It never fails
- [x] Every possible word lies within one step of exactly one code word
> No word is left over, and none is in doubt.
:::

::: recap
A code is a set of dots in a cube that keep their distance. The spectrum of the cube tells how large such a set can be.
:::
