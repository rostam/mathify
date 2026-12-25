---
title: Questions that rules leave open
part: 4
blurb: How one can prove that something cannot be proved.
---
For two thousand years people tried to prove one rule of geometry from the others: *through a point beside a line there is exactly one parallel*. They all failed. In the 19th century it became clear why.

::: demo cx-parallel
How many parallels are there through the yellow point? That depends on the world.
:::

There are worlds in which all other rules of plane geometry hold, but not this one. In the saddle world there are many parallels. If the rule could be proved from the others, then it would have to hold there too. It does not. So there can be *no proof*. (On the ball there are none, but there a few of the other rules change as well.)

::: theorem How to prove that something is unprovable
If there is one {g:world} in which all {a:rules} hold and a {a:statement} is {g:true}, and another in which all rules hold and it is {g:false}, then the rules can {a:neither prove nor disprove} it.
:::

This is the plan for the rest of the course. We need two worlds of sets. Both obey ZFC. In one CH is true, in the other it is false.

That there must be *some* undecided questions was shown by Kurt Gödel in 1931. He built a statement that says about itself: "I cannot be proved." If the rules are free of contradictions, then neither it nor its opposite can be proved. But this statement had been constructed for the purpose. CH was the first question that people had really wanted answered and that turned out to be of this kind.

::: precise
Soundness: what is provable holds in every model. Gödel’s first incompleteness theorem (in Rosser’s version): a consistent theory with recognizable axioms that contains elementary arithmetic is incomplete. Second: it does not prove its own consistency. So all independence results for ZFC are stated "if ZFC is consistent".
:::

::: quiz
How do you show that a statement cannot be proved?
- [x] Find a world in which the rules hold but the statement is false
- [ ] Try for a long time
> What is proved holds in every world that obeys the rules.

What was new about CH compared with Gödel’s statement?
- [ ] It is longer
- [x] It is a natural question that people had asked before
> Gödel’s statement was built in order to be undecidable.
:::

::: recap
Two worlds with the same rules and different answers: that proves that the rules do not decide the question.
:::
