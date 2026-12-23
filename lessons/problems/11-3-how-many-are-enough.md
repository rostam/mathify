---
title: How many are enough?
part: 11
blurb: The bound of Erdős and Rado.
---
Now let the clubs have 3, 10 or 1,000 members. Erdős and Rado showed that a sunflower must appear here too.

The idea is a kind of ladder. **Take clubs that do not touch at all, as many as you can.** If there are three, you have a sunflower with an empty core, and you are finished. If there are only two, then {g:every other club} must share a member with one of them. So some member is very popular. Look only at the popular member's clubs and take that member out of each. The clubs are now one smaller, and you begin again.

::: theorem The Sunflower Lemma (Erdős and Rado, 1960)
If the clubs have $k$ members each and there are more than {a:$k! × 2^k$} of them, then three of them form {g:a sunflower}.
:::

The sign $k!$ means $1 × 2 × 3 × … × k$. It grows faster than anything that doubles. Erdős and Rado felt that this was far too much, and that the truth should be of the form $C^k$: **with each additional member the limit is multiplied by a fixed number.**

::: demo px-factors
Make the clubs larger. By what factor does the limit grow for each member?
:::

For sixty years nobody could get rid of the growing factor. In 2019 Ryan Alweiss, Shachar Lovett, Kewen Wu and Jiapeng Zhang pushed it down to about the logarithm of $k$, which grows very slowly. That was a sensation. But slowly growing is not the same as fixed.

::: precise
Sunflower Lemma: $M_r(k) ≤ k! (r−1)^k$. Conjecture: for each $r$ there is $C_r$ with $M_r(k) ≤ C_r^k$. Alweiss, Lovett, Wu and Zhang, with improvements by Rao and by Bell, Chueluecha and Warnke, reached $(C r log k)^k$.
:::

::: quiz
What do you do in the first step of the ladder?
- [x] Collect clubs that do not touch each other
- [ ] Count all people
> Three of them would already be a sunflower.

What did Erdős and Rado want instead of $k!$?
- [x] A fixed factor for each additional member
- [ ] A limit that does not depend on the size of the clubs
> The limit must grow. But it should only grow by a fixed factor each time.
:::

::: recap
Enough clubs always contain a sunflower. The old limit grows with a factor that itself keeps growing. The conjecture asks for a fixed factor.
:::
