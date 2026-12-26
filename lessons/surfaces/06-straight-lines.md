---
title: Straight lines are enough
part: 1
blurb: You never need to bend a line.
---
We allowed lines to be bent. Do we need that? Perhaps some networks can only be drawn without crossings if the lines wind around each other.

They do not. István Fáry proved this in 1948, and Klaus Wagner had already done so in 1936.

::: theorem Fáry’s Theorem
Every {g:planar network} with at most one line between any two dots can be drawn with {g:straight lines} and {a:no crossings}.
:::

There is a beautiful way to find such a drawing. Nail the dots of one region to the wall as a regular polygon. Make all lines of {g:rubber}. Let go.

::: demo tg-springs
Let the rubber bands pull. If the network is planar and firm enough, the tangle undoes itself.
:::

William Tutte proved in 1963 that this always works for planar networks that do not fall apart when two dots are removed. More about it is in the [course on algebraic graph theory](graph-18-drawing.html). The third network in the figure is not planar. There the bands pull too, but crossings remain.

How much space is needed? One could fear that some dots move extremely close together. That can also be avoided: in 1990 it was shown by two different methods that $n$ dots always fit on a grid with about {a:$n$ times $n$} places. That made the theorem useful for computer programs that draw networks.

::: precise
Tutte: for a 3-connected planar graph with a facial cycle fixed as a convex polygon, the barycentric embedding is planar with convex faces. Schnyder (1990): every planar graph with $n ≥ 3$ vertices has a straight-line embedding on the $(n - 2) × (n - 2)$ grid; de Fraysseix, Pach and Pollack showed the same for $(2n - 4) × (n - 2)$.
:::

::: quiz
Can there be a planar network that needs bent lines?
- [ ] Yes, if it is large
- [x] No, straight lines are always enough
> This holds as long as no two dots are joined by several lines.

What happens with rubber bands if the network is not planar?
- [x] They come to rest, but crossings remain
- [ ] They tear
> No drawing without crossings exists, so they cannot find one either.
:::

::: recap
Every planar network can be drawn with straight lines. Rubber bands often find such a drawing by themselves.
:::
