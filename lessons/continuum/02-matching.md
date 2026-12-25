---
title: Counting without numbers
part: 1
blurb: How to compare two collections without knowing how large they are.
---
Imagine a dance. You want to know whether there are as many leaders as followers. You could count both groups. But there is a simpler way: ask everyone to find a partner. If nobody is left over, the groups are equally large.

This works without a single number. And that is why it also works for {g:infinite collections}.

::: demo cx-match
Choose two collections and look at the partners.
:::

Take the whole numbers 1, 2, 3, … and the even numbers 2, 4, 6, …. Give each number its double as a partner. Nobody is left over, on either side. So there are {a:just as many} even numbers as whole numbers!

That feels wrong, since the even numbers are only a part. Galileo noticed the same thing with square numbers in 1638. He concluded that "more" and "fewer" make no sense for infinite collections. Cantor drew a bolder conclusion: they do make sense, but the old rule "the part is smaller than the whole" only holds for finite collections.

::: theorem Same size
Two {g:collections} have the {a:same size} if their members can be paired off so that {g:nobody is left over} on either side.
:::

Note one thing. It is enough if *one* pairing works. That another attempt leaves someone over proves nothing.

::: precise
$|A| = |B|$ if there is a bijection $f: A → B$. $|A| ≤ |B|$ if there is an injection. A set is infinite in the sense of Dedekind if it is in bijection with a proper subset of itself.
:::

::: quiz
How do you show that two collections have the same size?
- [x] Find one pairing in which nobody is left over
- [ ] Check that no pairing leaves anyone over
> One good pairing is enough. Bad ones exist for all infinite collections.

Which are there more of: whole numbers or square numbers?
- [ ] Whole numbers
- [x] Neither, both have the same size
> Pair each number with its square: 1 with 1, 2 with 4, 3 with 9.
:::

::: recap
Pairing replaces counting. For infinite collections a part can be as large as the whole.
:::
