---
title: The case for no
part: 6
blurb: New rules that fulfil more wishes put the line on rung 2.
---
The usual rules do not decide. Then do we need *more* rules? Gödel thought so. New rules should not be arbitrary, but natural and fruitful. One family of candidates continues Cohen’s idea.

::: demo cx-wishes
Fulfil one wish after another by adding a few digits each time.
:::

Cohen could fulfil {a:countably many} wishes. What about {a:$ℵ_1$} many? If CH holds, that must fail. For then the line has only $ℵ_1$ points, and you could wish: "be different from this one", for each of them. No number can fulfil all of these. So the rule "$ℵ_1$ wishes can also be fulfilled" says that CH is false.

Rules of this kind are called {g:forcing axioms}. They say that the world is *rich*: whatever could be added by a harmless kind of forcing is in a sense already there. The strongest is {g:Martin’s Maximum}, found by Matthew Foreman, Menachem Magidor and Saharon Shelah in 1988.

::: theorem Martin’s Maximum decides
If {g:Martin’s Maximum} holds, then the line stands {a:exactly on rung 2}: {a:$2^{ℵ_0} = ℵ_2$}.
:::

That is remarkable. The rule does not speak of the line at all, but it yields one definite answer. There was a second candidate, found by Hugh Woodin in a completely different way. It also gave $ℵ_2$. For a long time nobody knew whether the two are compatible. In 2021 David Asperó and Ralf Schindler proved that a slightly stronger form of the first *implies* the second. Two roads lead to the same summit. For many that is the best argument yet that CH is false.

::: precise
Martin’s axiom for $ℵ_1$ dense sets and ccc orders implies $c > ℵ_1$ (Martin and Solovay, 1970). MM is the same for all orders that preserve stationary subsets of $ω_1$; it implies $c = ℵ_2$, and so does the weaker proper forcing axiom PFA (Todorčević and Veličković). Asperó and Schindler: $MM^{++}$ implies Woodin’s axiom $(∗)$.
:::

::: quiz
Why can $ℵ_1$ wishes not all be fulfilled if CH holds?
- [x] One could wish for a number that is different from every number
- [ ] There is not enough time
> With CH, $ℵ_1$ wishes are enough to exclude every single point.

What does Martin’s Maximum say about the line?
- [ ] It has $ℵ_1$ points
- [x] It has $ℵ_2$ points
> Although the rule itself does not speak of the line.
:::

::: recap
Rules that make the world rich in sets give the answer $ℵ_2$. Two very different rules of this kind agree.
:::
