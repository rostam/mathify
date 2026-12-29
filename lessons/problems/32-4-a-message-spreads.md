---
title: A message spreads
part: 32
blurb: Do not look at one person, look at groups.
---
For general networks people first tried to prove *a little less*. In 2003 it was shown that somebody always has a second circle of at least {a:65.7 percent} of the first. For twenty years nothing better was found. In 2024 it became {a:71.5 percent}. It was still a long way to 100.

The decisive change was another view. Do not look at one person, but at {g:a whole group}. The group knows a message. Everybody passes it on along the arrows. How many people are new in each round?

::: demo px-spread
Tap people to form a group. Then let the message run on.
:::

::: theorem From people to groups
Suppose there were {g:a counterexample}. Then there would also be a network in which, {g:for every group}, {a:each round brings fewer new people} than the round before, until the message has reached everyone.
:::

So the new people would become fewer and fewer, whatever group you start with. That is a very strange network! It seems as if one only has to follow the message to find a contradiction. But that is not enough: the message simply reaches everybody at some point, and then it is over.

Tyler Seacrest had worked out this view of groups in 2019. OpenAI's paper made his inequality stronger. That is the first half of the proof.

::: precise
For a set $X$ let $X^+$ be $X$ together with all out-neighbours and $b(X) = |X^+| - |X|$. A smallest counterexample leads to an oriented graph with $b(X^+) < b(X)$ for every nonempty proper subset $X$. The constants are 0.657298 (Chen, Shen and Yuster, 2003) and 0.715538 (Huang and Peng, 2024). The conjecture was also known if somebody follows at most 7 people.
:::

::: quiz
What would happen in a counterexample when a message spreads?
- [x] Each round would bring fewer new people
- [ ] The message would never arrive
> And that for every group with which one can start.

Why is this not yet a contradiction?
- [x] The message could simply reach everybody and stop
- [ ] Because messages do not travel
> A further idea is needed. It comes in the next lesson.
:::

::: recap
If one looks at groups instead of single people, a counterexample becomes very strange: each round of a message brings fewer new people.
:::
