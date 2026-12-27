---
title: The space around the knot
part: 3
blurb: All the information lies not in the string but in the space around it.
---
Seen from inside, every knot is just a circle. An ant on the string would not notice anything. The secret must lie in the {g:space around it}.

How do you explore this space? With loops of thread. Start in front of your nose, go around a strand of the knot and back again. Such loops can be joined one after the other. Together they form the {a:knot group}.

::: demo kt-group
Each strand has a loop, a, b or c. At each crossing one rule applies.
:::

For the group one only needs a loop for each strand and a rule for each crossing. For the trefoil that makes three letters and three rules, one of which is superfluous. If the order did not matter, all letters would be equal, and the group would be boring. In *that* case we would have a plain ring.

::: theorem The Group Knows the Ring (Papakyriakopoulos, 1957)
A {g:knot} is a {g:plain ring} exactly if its {a:knot group} is just the {a:whole numbers}, that is if the order never matters.
:::

Max Dehn published a proof as early as 1910. Nineteen years later Hellmuth Kneser found a gap in it. Christos Papakyriakopoulos, a quiet man who lived only for mathematics, closed it in 1957.

And the space itself knows even more:

::: theorem The Gordon–Luecke Theorem (1989)
If the {g:spaces around} two knots are the same, then the {g:knots are the same}, up to mirror images.
:::

So why isn’t everything solved? Because groups are just as hard to compare as knots. Two lists of rules can describe the same group, and it is not visible. We have moved the question, not answered it. But for each group one can ask simple test questions. The colourings from lesson 7 are just such questions.

::: precise
Wirtinger presentation: one generator per arc and one relation $x_k = x_i x_j x_i^{-1}$ per crossing. $π_1(S^3 - K) ≅ ℤ$ if and only if $K$ is trivial, by Dehn’s lemma. For prime knots the group determines the knot up to mirror image (Whitten, 1987, with Gordon and Luecke).
:::

::: quiz
Why does it not help to look at the string itself?
- [x] Seen from inside, every knot is just a circle
- [ ] The string is too thin
> The knotting lies in how the string is placed in space.

When does the knot group consist of the whole numbers only?
- [ ] For every knot with three strands
- [x] Only for the plain ring
> That is what Papakyriakopoulos proved.
:::

::: recap
The space around a knot contains everything. Its loops form the knot group, and it recognizes the plain ring.
:::
