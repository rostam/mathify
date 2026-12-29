---
title: As tight as can be
part: 32
blurb: Why the rule is needed, and why there is nothing to give away.
---
Is the rule about not following back really needed? Imagine a group in which *everybody follows everybody*. Then the first circle contains all the others, and for the second nobody is left. So without the rule the statement is false.

And is there somebody for whom it is trivial? Yes: whoever follows {g:nobody}. Then both circles are empty, and 0 is at least 0. So a counterexample would need a network in which everybody follows at least one person.

Now put people in a ring. Each follows the next few, clockwise.

::: demo px-ringfollow
Change the number of people and how many each one follows.
:::

If each follows the next 3, then in two steps one gets 6 places further. The first circle has {a:3} people, the second also {a:3}. And this is true {g:for everybody}, since all stand exactly alike.

::: theorem No room to spare
There are {g:networks} in which {a:both circles are equally large} for {g:every} person. So "at least as large" cannot be replaced by "larger".
:::

This is what makes the problem hard. An estimate that loses only a little is already not good enough. Such borderline cases are very different from each other, and a proof must fit all of them exactly.

::: precise
For $n ≥ 2k + 1$ take the vertices $0, …, n - 1$ on a circle with arrows from $i$ to $i + 1, …, i + k$. Then $|N^+| = k$ and $|N^{++}| = min(k, n - 1 - k) = k$. A vertex without outgoing arrows, a sink, always satisfies the conjecture.
:::

::: quiz
Why must nobody follow back?
- [x] If all follow each other, the second circle is empty
- [ ] Because it is impolite
> Then the first circle already contains everybody.

What does the ring show?
- [x] The two circles can be equally large for all
- [ ] The conjecture is false
> A tie is allowed. The ring shows that one cannot ask for more.
:::

::: recap
Without the rule the statement would be false. In a ring both circles are equally large for everybody, so there is no room to spare.
:::
