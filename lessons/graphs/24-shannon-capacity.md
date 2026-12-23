---
title: Sending without confusion
part: 4
blurb: A pentagon that kept its secret for 23 years.
---
A noisy line can send five signals. But some look alike: signal 1 can be mistaken for 2, 2 for 3, 3 for 4, 4 for 5, and 5 for 1. So the confusions form a {g:pentagon}.

If you want no mistakes at all, you can use only two signals, say 1 and 3. Can you do better?

Claude Shannon noticed in 1956 that you can, if you send *pairs*. Two pairs are confused only if they can be mistaken in both places.

::: demo shannon
Choose a rule for the five pairs. Are any two of them confusable?
:::

With pairs, five messages are possible, not just four. So per signal it is as if you had $√5 ≈ 2.236$ signals, and not 2. Could longer blocks do still better? The question remained open for 23 years.

::: theorem Lovász’s Theorem (1979)
The {g:pentagon} allows {a:exactly $√5$} clear signals per use. {a:No code, however long}, does better.
:::

## The umbrella

László Lovász placed an arrow in space for each signal. Signals that *cannot* be confused get arrows at right angles. Then he looked at how closely all the arrows can be gathered around one handle, like the ribs of an umbrella that you slowly close. The result is a number, the {a:theta number}. It works for every network.

::: theorem The Sandwich Theorem
The {a:theta number} always lies between {g:two numbers that are very hard to find}: the size of the largest group with {g:no two dots joined}, and the smallest number of {g:fully joined groups} that cover all dots. Yet theta itself is {a:easy to calculate}.
:::

That something easy can sit between two hard things was a sensation. It started a whole branch of computer science.

For a ring of *seven* the capacity is still not known. It is between about 3.258 and 3.318.

::: precise
$Θ(G) = sup_k α(G^k)^{1/k}$ for the strong product, and $α(G) ≤ Θ(G) ≤ ϑ(G)$, where $ϑ(G)$ is the value of a semidefinite program. $ϑ(C_5) = √5$.
:::

::: quiz
Why are pairs better than single signals?
- [x] Two pairs need to differ clearly in one place only
- [ ] They are sent faster
> That gives more freedom than using safe signals in each place.

What is special about the theta number?
- [ ] It is always a whole number
- [x] It is easy to calculate, and it lies between two numbers that are hard to find
> So it gives useful limits where a direct search would be hopeless.
:::

::: recap
Clever pairs beat single signals. Lovász's arrows show where the limit lies.
:::
