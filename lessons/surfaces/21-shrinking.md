---
title: Shrinking instead of searching
part: 5
blurb: A second way to recognize culprits, and it reaches much further.
---
Kuratowski looked for culprits with extra dots on their lines. In 1937 Klaus Wagner found a more flexible way: {g:shrinking}.

::: demo tg-minor
Tap a line, and it shrinks until its two dots become one. Can you turn this network into $K_5$?
:::

You may do three things: remove a dot, remove a line, or let a line {g:shrink} until its ends melt together. What can arise in this way is called a {g:minor} of the network.

Why is shrinking harmless? Imagine a drawing without crossings. If you pull a line together slowly, no crossing arises. So: *what can be drawn on a surface can still be drawn on it after shrinking.* This is true for each surface.

::: theorem Wagner’s Theorem (1937)
A {g:network} is {a:planar} exactly if neither {g:$K_5$} nor {g:$K_{3,3}$} is a {g:minor} of it.
:::

The Petersen network in the figure shows the difference. It does *not* contain $K_5$ in Kuratowski’s sense, since each of its dots has only three neighbours, and $K_5$ needs four. But if you shrink the five spokes, the outer and the inner ring melt into one, and there it is.

Wagner went further. What do networks *without* $K_5$ look like, even if they are not planar? He found that all of them are glued together from planar pieces and one single special network with 8 dots. This picture of a "kit" became the model for everything that follows.

::: precise
$H$ is a minor of $G$ if $H$ arises from a subgraph of $G$ by contracting edges. Equivalently: there are disjoint connected sets of vertices, one for each vertex of $H$, joined by an edge whenever $H$ requires it. The special graph is the Wagner graph $V_8$.
:::

::: quiz
What happens to a drawing without crossings when a line shrinks?
- [x] It stays free of crossings
- [ ] New crossings can arise
> That is why minors fit so well with surfaces.

Why does the Petersen network not contain $K_5$ in Kuratowski’s sense?
- [ ] It has too few dots
- [x] Its dots have only three neighbours each
> In $K_5$ each dot has four. By shrinking, however, dots with more neighbours can arise.
:::

::: recap
A minor arises by removing and shrinking. A network is planar unless $K_5$ or $K_{3,3}$ is a minor.
:::
