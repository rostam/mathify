---
title: Counting handles
part: 3
blurb: The genus of a knot, and a proof that knots never cancel.
---
Every surface with one edge is a disc with a number of {g:handles}. The smallest number of handles that a surface with the given knot as its edge can have is called the {a:genus} of the knot.

Only the plain ring has genus {a:0}: if a knot is the edge of a disc, you can pull it together along the disc into a tiny ring. Trefoil and figure-eight have genus {a:1}.

::: demo kt-genus
Add two knots and count circles and crossings. What happens to the number of handles?
:::

::: theorem The Genus Adds Up (Schubert, 1949)
For the {g:sum of two knots}: {a:genus of the sum = genus of the first + genus of the second}.
:::

From this it follows at once that knots never cancel. If the sum has genus 0, both parts have genus 0, since there are no negative handles. So both were plain rings. No trick with infinity is needed.

And another gift: a knot of genus 1 is *prime*. For 1 can only be written as 1 + 0. So every knot can only be taken apart finitely often.

Why does the genus add up? Imagine a ball that contains only the first knot, with the string piercing it twice. A best surface for the whole knot cuts through the ball’s skin. By cutting and gluing you can arrange that it does so in just one single line. Then the surface falls into two parts, one for each knot.

How does one know that a surface has *as few* handles as possible? For drawings in which the string runs above and below in turn, Seifert’s recipe always gives the best one. In general it does not. But there are tools with which a computer can find the exact number.

::: precise
$g(K_1 # K_2) = g(K_1) + g(K_2)$. For alternating diagrams, Seifert’s algorithm gives a minimal genus surface (Crowell, Murasugi, 1958 to 1959). Knot Floer homology detects the genus (Ozsváth and Szabó, 2004).
:::

::: quiz
Which knot has genus 0?
- [x] Only the plain ring
- [ ] Every knot with an even number of crossings
> Whoever is the edge of a disc can be pulled together along it.

The sum of two knots has genus 2. What is possible?
- [ ] 3 and −1
- [x] 1 and 1
> Handles cannot be negative. 2 and 0 would also be possible, if one is the plain ring.
:::

::: recap
The genus counts the handles of the best surface. It adds up, and so knots cannot cancel each other.
:::
