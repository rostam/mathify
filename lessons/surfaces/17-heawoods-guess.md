---
title: Heawood’s formula
part: 4
blurb: How many colours for a surface with a hundred holes?
---
How many colours do maps on other surfaces need? Heawood found a formula in 1890, and it is astonishingly easy to understand.

::: demo tg-heawood
Add handles. How many colours are certainly enough?
:::

The idea is the same as for six colours on paper. If there is always a dot with few neighbours, you can take it away, colour the rest and put it back. On a surface with handles more lines are allowed, so the dots have more neighbours. But the number of dots plays a part as well: to have many neighbours, you need many dots. If you weigh both against each other, you get a square root.

::: theorem Heawood’s Bound (1890)
On a {g:surface with $g$ handles}, $g$ at least 1, every map can be coloured with {a:$(7 + √(1 + 48g))/2$} colours, {a:rounded down}.
:::

For one handle that gives (7 + 7)/2 = {a:7}. For two it gives {a:8}, for a hundred {a:38}.

If you put in $g = 0$, the formula gives {a:4}. That would be the four colour theorem! But for the ball the proof does not work, of all cases. It needs at least one hole. So for 86 years the simplest surface remained the only one with handles that nobody could handle.

Heawood also claimed that so many colours are *really needed*, that is that on each surface there is a map with so many countries all touching each other. He showed it for the torus. For the others he thought it was clear. It was not.

::: precise
$H(g) = ⌊(7 + √(1 + 48g))/2⌋$. If $G$ is critical with chromatic number $c$, then every degree is at least $c - 1$ and $V ≥ c$, so $(c - 1)V ≤ 2E ≤ 6V - 6χ$; with $χ ≤ 0$ this gives $c^2 - 7c + 6χ ≤ 0$. Non-orientable: $χ = 2 - k$.
:::

::: quiz
How many colours are certainly enough on a surface with one handle?
- [ ] 4
- [x] 7
> (7 + √49)/2 = 7.

For which surface does Heawood’s proof not work?
- [x] The ball
- [ ] The torus
> His estimate needs at least one hole.
:::

::: recap
Heawood’s formula says how many colours are enough on a surface with holes. It remained open whether so many are needed.
:::
