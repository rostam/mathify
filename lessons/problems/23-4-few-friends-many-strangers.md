---
title: Few friends, many strangers
part: 23
blurb: Circles with clever jumps.
---
Now let the sizes differ. We fix a small number of friends, say {g:3}, and look for a large number of strangers, {a:$t$}. How large must the party be?

Good examples often come from a circle. Place the guests in a ring. Two know each other if the distance between their seats belongs to a chosen list of {a:jumps}.

::: demo px-ring
Choose a famous ring, or set your own jumps. How large are the largest groups?
:::

In the ring with 17 seats and jumps 1, 2, 4 and 8 there are no four mutual friends and no four mutual strangers. That is why you need 18.

For three friends and very many strangers, Jeong Han Kim found out in 1995 how the number grows: like {a:$t^2$ divided by the logarithm of $t$}. For four friends it took until 2023. Then Sam Mattheus and Jacques Verstraëte found a wonderful example from **geometry**: the guests are lines, and they know each other if the lines meet in a certain way.

::: theorem Kim's Theorem (1995)
For {g:3 friends or $t$ strangers} one needs about {a:$t^2 / log t$} guests, up to a fixed factor.
:::

::: precise
Ajtai, Komlós and Szemerédi showed in 1980 that $r(s, t)$ is at most a constant times $t^{s−1} / (log t)^{s−2}$. For $s = 4$, Mattheus and Verstraëte reached $t^3 / (log t)^4$ from below.
:::

::: quiz
Why are 17 guests not enough for four and four?
- [x] There is a ring of 17 without such a group
- [ ] 17 is a prime number
> The ring is the example that avoids both.

Where did the breakthrough for four friends come from?
- [x] From geometry
- [ ] From tossing coins
> Lines and points form networks with few friends in common and yet many lines.
:::

::: recap
If the group of friends is small and that of strangers large, good examples come from rings and from geometry.
:::
