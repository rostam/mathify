---
title: If they must cross, how often?
part: 6
blurb: From a simple count to a law for all networks.
---
If a network cannot be drawn without crossings, the next question is: how *few* are possible? This is the {a:crossing number}.

::: demo tg-crossings
Add lines. At first the crossings can be avoided, and then they explode.
:::

You already know a simple limit. A planar network has at most $3n - 6$ lines. Each line beyond that costs at least one crossing. But that is far too modest. In truth the number grows much faster.

::: theorem The Crossing Lemma (1982)
A {g:network} with {a:$n$} dots and {a:$m$} lines, $m$ at least $4n$, has {a:at least $m^3/(64n^2)$} {g:crossings} in every drawing.
:::

The proof is one of the most elegant there is. Take a drawing with as few crossings as possible. Now toss a biased coin for each dot: it stays or goes. A line only survives if *both* ends stay. A crossing only survives if all *four* ends stay. So crossings disappear much faster than lines. Now apply the modest limit to what remains. If you choose the coin well, the strong law comes out.

The lemma was found by two groups independently: Miklós Ajtai, Václav Chvátal, Monroe Newborn and Endre Szemerédi, and Tom Leighton, who needed it for computer chips. In 1997 László Székely noticed that it solves old puzzles about points and lines in a few lines of text.

How many crossings are needed if *all* dots are joined? In 2026 solutions to this old question were announced. The [short course on lines that cross](crossing-lines.html) tells about it.

::: precise
If each vertex is kept with probability $p$: $p^4 cr ≥ p^2 m - 3pn$; with $p = 4n/m$ this gives $cr(G) ≥ m^3/(64n^2)$. Better constants are known for somewhat larger $m$. Computing the crossing number is NP-hard (Garey and Johnson, 1983).
:::

::: quiz
Why do crossings disappear faster than lines when dots are removed at random?
- [x] A crossing needs four dots to stay, a line only two
- [ ] Crossings are smaller
> If each dot stays with probability one half, a line stays with 1/4 and a crossing with 1/16.

What happens if you double the number of lines with the same dots?
- [ ] The limit doubles
- [x] The limit becomes eight times as large
> In the formula the number of lines occurs to the third power.
:::

::: recap
With many lines crossings are unavoidable. Their number grows at least with the third power of the number of lines.
:::
