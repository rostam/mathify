---
title: There is no largest infinity
part: 2
blurb: From every collection you can make a larger one.
---
Is the line the largest thing there is? No. Cantor found a machine that makes something larger from *anything*: take {g:all possible selections}.

::: demo cx-subsets
Each column is one possible selection. Add members and see how the selections multiply.
:::

From three people you can make 8 different teams, counting the empty team and the full one. Each person is either in or out, so the number doubles with each person. From $n$ members you get {a:$2^n$} selections.

For infinite collections there are more selections than members as well. The proof is the diagonal once more, disguised as a story. Suppose every person could be given a team of their own, so that *every* possible team belongs to someone. Now take the {g:team of all people who are not in their own team}. Whose team is that? Say it belongs to Anna. Is Anna in it? If yes, then no. If no, then yes. So it belongs to nobody.

::: theorem Cantor’s Theorem (1891)
Every {g:collection} has {a:more selections than members}. So for every {a:infinity} there is a {a:larger one}.
:::

For the whole numbers this gives something we know already. A selection of whole numbers is an endless row of answers: yes, no, no, yes, …. Read as a number with digits 0 and 1, that is a point on the line. So the line is the collection of all selections of whole numbers, and its size can be written as {a:$c = 2^{ℵ_0}$}.

::: precise
For every set $X$: $|X| < |P(X)| = 2^{|X|}$. If $f: X → P(X)$, then ${x ∈ X : x ∉ f(x)}$ is not in the image of $f$. Also $|ℝ| = |P(ℕ)| = 2^{ℵ_0}$.
:::

::: quiz
How many selections can be made from 5 things?
- [x] 32
- [ ] 25
> Each thing doubles the number: 2 × 2 × 2 × 2 × 2.

Why is there no largest infinity?
- [x] The selections from any collection are always more numerous than its members
- [ ] Because one can always add 1
> Adding 1 does not enlarge an infinite collection, as the hotel showed.
:::

::: recap
All selections from a collection are more numerous than its members. The line has the size $2^{ℵ_0}$.
:::
