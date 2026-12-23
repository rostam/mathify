---
title: No three strangers
part: 13
blurb: Where to look for an exception.
---
If you want to disprove the conjecture, you need networks that need many colours for a **clear reason**. Here is one.

Imagine a party at which among any three guests, two know each other. So there are never {g:three strangers}. Now the guests are to wear colours, and those who know each other must differ. Then two guests may wear the same colour only if they are strangers. And **three guests can never share a colour**.

::: demo px-strangers
The lines join strangers. Each pair of strangers can share a colour. How many colours are needed?
:::

::: theorem The half rule
Among {g:$n$ guests without three strangers}, each colour is worn by at most 2. So at least {a:$n ÷ 2$ colours} are needed.
:::

That is a very simple lower limit. If Hadwiger is right, then any such party must hide a clique of at least half its size. Every guest may be used once, alone or melted together with others.

For more than twenty years experts had suspected that a counterexample might be found among these networks, if anywhere. In 1982 Pierre Duchet and Henri Meyniel showed that a hidden clique of **one third** always exists. Between a third and a half nobody knew what was true.

::: precise
If the independence number of $G$ is at most 2, then $χ(G) ≥ n/2$. Duchet and Meyniel: $h(G) ≥ n/(2α(G) − 1)$, so $h(G) ≥ n/3$ for $α(G) = 2$.
:::

::: quiz
Why can three guests not wear the same colour?
- [x] Two of the three always know each other
- [ ] There are too many colours
> And those who know each other must wear different colours.

How large must the hidden clique be if Hadwiger is right?
- [x] At least half the number of guests
- [ ] At least a third
> A third is proved. A half would be needed.
:::

::: recap
In networks without three strangers each colour can be used only twice. So they need many colours, and that makes them good candidates for an exception.
:::
