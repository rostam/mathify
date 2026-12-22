---
title: Calculating page by page
part: 5
blurb: Spectral sequences: start with a rough guess, then correct it again and again.
---
How do you estimate the cost of building a house? First you add up the obvious parts. Then you notice that some items cancel. Then some smaller corrections. After a few rounds, the number stops changing.

A {a:spectral sequence} is a calculation of that kind. It is a book of tables. Each {a:page} corrects the one before. Jean Leray invented it as a prisoner of war in the 1940s.

## The task

For a bundle, the homotopy groups of base, fibre and whole form one simple chain (lesson 27). For {a:homology} it is harder. The first guess is to *multiply*: a hole of size $p$ in the base and one of size $q$ in the fibre give one of size $p + q$ in the whole.

For plain layers that is right. For twisted ones it is too much, because the twist can destroy holes in pairs.

::: demo pages
Compare a twisted bundle with an untwisted one. Turn the page.
:::

In the Hopf fibration, the circle has a hole of size 1 and the sphere has one of size 2. The twist makes these two {a:cancel}. What remains is a hole of size 0 and one of size 3, just what a 3-sphere should have.

::: theorem The Leray–Serre Spectral Sequence
For a {g:bundle} over a simply connected base, there is a sequence of pages that starts with the {a:homology of base and fibre combined} and ends with the {a:homology of the whole}, up to a last step of reassembly.
:::

## How a page works

Each page is a table of groups with arrows. Following two arrows in a row always gives zero, which you know from lesson 14. So you can take homology *of the table itself*. The result is the next page. It has fewer entries and longer arrows. In the end the arrows point out of the table and nothing can change any more.

Sometimes you do not know the arrows, but you know what the answer must be. Then you can work out the arrows backwards, as in a crossword. That is how Serre reached the finiteness theorem of lesson 28.

Frank Adams built another such book in 1958, which starts from cohomology and leads to the {a:stable homotopy groups of spheres}. It is still the main tool. The newest computer calculations with it have gone up to around dimension 90.

::: precise
$E^2_{p,q} = H_p(B; H_q(F))$ converges to $H_{p+q}(E)$. The differential $d^r$ lowers $p$ by $r$ and raises $q$ by $r - 1$. The last step of reassembly is an extension problem.
:::

::: quiz
What happens when you turn a page?
- [x] Entries joined by an arrow can cancel
- [ ] New holes appear
> Pages only ever lose something. The first page is the most generous guess.

When is the first guess already right?
- [ ] When the fibre is a circle
- [x] When the layers are untwisted
> Then all arrows are zero and nothing cancels.
:::

::: recap
A spectral sequence computes in rounds. Start with too many holes and let the arrows cancel the false ones.
:::
