---
title: Darts against the hypothesis
part: 6
blurb: A strange colouring of the square, and an argument with two darts.
---
What would the world look like if CH were *true*? In 1919 Wacław Sierpiński found a picture that is hard to believe.

::: demo cx-triangle
The same picture one size smaller: finite instead of countable. Move the column and the row.
:::

In the figure there are infinitely many columns and rows. In each {g:column} only {a:finitely many} cells are pink. But in each {g:row} only finitely many cells are *not* pink. Going up, you see almost no pink. Going across, you see almost nothing but pink!

Under CH the same thing works for all points of a square, with "countable" instead of "finite". For then you can line up the numbers so that each has only countably many before it.

::: theorem Sierpiński’s Theorem (1919)
CH is true {a:exactly if} the points of a {g:square} can be coloured pink and blue so that every {g:vertical line} has only {a:countably many pink} points and every {g:horizontal line} only {a:countably many blue} ones.
:::

In 1986 Chris Freiling turned this into an argument *against* CH. Throw two darts at a line. The first hits the number $x$. If CH holds, then $x$ comes with a short list: all numbers that stand before it in the queue. The second dart hits $y$. The chance of hitting one of countably many points is zero. So $y$ is surely not on the list of $x$. But nobody knows which dart was first! So $x$ is not on the list of $y$ either. But one of the two must stand before the other in the queue. A contradiction?

It is not a proof. The rules of probability do not permit the step in which the darts are exchanged for such a wild colouring. But many people find it convincing. What do you think?

::: precise
Freiling’s axiom of symmetry: for every $f$ that assigns to each real a countable set of reals, there are $x, y$ with $y ∉ f(x)$ and $x ∉ f(y)$. In ZFC it is equivalent to the negation of CH. Under CH, Sierpiński’s set is not measurable, so Fubini’s theorem does not apply.
:::

::: quiz
What is odd about the picture?
- [x] Column by column almost nothing is pink, and row by row almost everything
- [ ] It has no corners
> For a finite square that is impossible, because both ways give the same number of cells.

Why are the darts not a proof?
- [ ] Because darts are too thick
- [x] For such wild sets the rules of probability do not allow the two darts to be exchanged
> Whoever accepts the step has added a new rule.
:::

::: recap
If CH is true, there are very strange colourings. Freiling takes that as a reason to think that it is false.
:::
