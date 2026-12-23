---
title: Patterns that repeat
part: 17
blurb: Slide the floor onto itself.
---
Copy the floor onto a transparent sheet and slide it. Sometimes the copy lies **exactly on the original** again. Then the pattern {g:repeats}.

::: demo px-slide
Slide the copy. Where does it fit exactly?
:::

If a floor repeats in two different directions, a small piece is enough to describe it completely, like a wallpaper. This is what most floors look like.

In this course the tiles may only be **slid**, not turned or flipped. That seems to make things simpler. And one might suspect: if a tile covers the floor at all, then there must also be a way that repeats. This does not say that every floor repeats. With squares you can shift each row as you like. It only says that **one** repeating floor exists.

::: theorem Bhattacharya's Theorem (published in 2020)
If {g:a tile made of squares} covers the plane by sliding along the grid, then it can also do so in {a:a pattern that repeats}.
:::

The tile may even consist of separate pieces, like islands that always move together. On a line this has been known for much longer, and there the proof is short.

::: precise
A finite set $F ⊂ Z^2$ tiles if there is a set $A$ such that every point has exactly one representation $a + f$. The tiling is periodic if $A$ does not change under two independent shifts. In $Z$ every tiling by a finite tile is periodic (Newman, 1977).
:::

::: quiz
When does a pattern repeat?
- [x] If a shifted copy lies exactly on the original
- [ ] If it consists of squares
> With squares you can also lay patterns that do not repeat.

What does Bhattacharya's Theorem say?
- [x] At least one covering that repeats exists
- [ ] Every covering repeats
> One is enough. There may also be irregular ones.
:::

::: recap
A pattern repeats if you can slide it onto itself. In the plane, every tile of squares that covers it by sliding can also do so with repetition.
:::
