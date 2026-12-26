---
title: Colours without a surface
part: 6
blurb: Why do maps need only four colours? A famous explanation, and what became of it in 2026.
---
*Why* are four colours enough for maps? In 1943 Hugo Hadwiger proposed an explanation that needs no surfaces at all: a network only needs many colours if {g:many dots that are all joined} are hidden in it, as a {g:minor}.

::: demo tg-melt
Let the marked groups melt. How many dots remain, all joined to each other?
:::

For maps this fits perfectly. $K_5$ is never a minor of a planar network. So if Hadwiger is right, no map needs five colours.

For a long time everything supported it. For up to six colours it was proved. The [short course on hidden cliques](hidden-cliques.html) tells what happened then. In autumn 2026 OpenAI announced that the guess is *false* for enormous networks, with a proof found by an AI model.

## What remains true

Almost at the same time others proved that Hadwiger was not far wrong. In December 2026 Sergey Norin gave a proof of only two pages, which an AI model had found and he had checked and rewritten:

::: theorem Three times is enough (Norin, December 2026)
If {g:$K_{t+1}$} is {g:not a minor} of a network, then {a:$3t - 2$ colours} are enough for it.
:::

For maps nothing changes. The four colour theorem stands.

And on surfaces there is another pleasant surprise. Carsten Thomassen showed in 1997 that for each surface there are only *finitely many* reasons why a network needs more than five colours. So on a double torus or on a surface with a hundred holes, five colours are nearly always enough. The big Heawood numbers are only needed for a few small, dense networks.

::: precise
Hadwiger’s conjecture: no $K_{t+1}$ minor implies $χ ≤ t$. Proved for $t ≤ 5$ (Robertson, Seymour and Thomas, 1993, for $t = 5$). Norin: $χ ≤ 3t - 2$ (arXiv 2612.26943). Thomassen: for each surface there are finitely many 6-critical graphs, so 5-colourability can be tested in polynomial time.
:::

::: quiz
How does Hadwiger’s guess explain the four colours of maps?
- [x] Five dots that are all joined are never hidden in a map, so there is no reason for a fifth colour
- [ ] Maps have only four regions
> His guess says that otherwise there is no reason.

What does the disproof change for maps?
- [ ] Some now need five colours
- [x] Nothing, the four colour theorem has its own proof
> Only the explanation does not hold in full generality.
:::

::: recap
Hadwiger wanted to explain all colours by hidden groups. According to a paper from 2026 this is false in general, but true up to the factor three.
:::
