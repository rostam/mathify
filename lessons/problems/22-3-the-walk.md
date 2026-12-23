---
title: The walk
part: 22
blurb: Can you walk to infinity?
---
Now the Gaussian primes are your stepping stones. In 1962 Basil Gordon asked: **can you walk to infinity if each step has a limited length?** You may walk round the gaps in any direction.

::: demo px-moat
Choose the longest step. The pink stones can be reached from the middle.
:::

With steps of length {a:1.42} you do not get past the first few stones. With length 2 you come a good way further, and with 2.83 further still. But each time you meet {g:a moat}: a ring without stones that is too wide to cross.

By computer this has been continued up to steps of length 6. There too a moat encloses the start.

::: theorem A moat of width 6 (Tsuchimura, 2005)
With steps of {a:length up to 6} nobody gets from {g:the middle} to infinity.
:::

But that is only one step length after another. Perhaps with steps of length 100 you could walk for ever? To answer this a computer is no help. **One needs an argument for every step length at once.**

::: precise
Join two Gaussian primes if their distance is at most $D$. The question is whether this network has an infinite connected part for some $D$. Large empty discs are easy to find, but one can walk round them.
:::

::: quiz
What is a moat?
- [x] A ring without stones around the start
- [ ] A long row of stones
> If it is wider than your step, you cannot get across.

What can a computer show here?
- [x] That a certain step length is not enough
- [ ] That no step length is enough
> There are infinitely many step lengths, and it can try only one after another.
:::

::: recap
Can you walk to infinity on Gaussian primes with limited steps? For steps up to length 6 computers found a moat around the start.
:::
