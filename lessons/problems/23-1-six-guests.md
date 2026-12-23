---
title: Six guests
part: 23
blurb: A pattern that you cannot avoid.
---
Invite six people to a party. Any two of them either know each other or do not. Then there are always **three who all know each other, or three who are all strangers**. No matter whom you invite!

Draw the guests as dots. {g:A pink line} means that two know each other, {a:a blue line} that they do not. Try to avoid a triangle of one colour.

::: demo px-party
Tap the lines to change their colour. Can you avoid every triangle of one colour?
:::

With five guests it can be done. With six it cannot. And the proof is short. Take one guest, say Ada. Ada has five lines. At least {a:three} of them have the same colour, let us say pink. They lead to three guests. If two of these know each other, they form a pink triangle with Ada. If none do, the three form a blue triangle. **Done.**

::: theorem Six are enough
Among {g:six people} there are always {a:three} who all know each other or three who are all strangers.
:::

You have checked 32,768 possible parties with one small thought.

::: precise
The Ramsey number $r(s, t)$ is the smallest $n$ such that every network on $n$ dots contains $s$ dots that are all joined or $t$ dots of which no two are joined. So $r(3, 3) = 6$.
:::

::: quiz
Why does Ada have three lines of the same colour?
- [x] Five lines and only two colours
- [ ] Ada knows three people
> If each colour occurred at most twice, that would be only four lines.

Is it possible with five guests?
- [x] Yes, with five one can avoid it
- [ ] No, never
> Colour the outer ring pink and the inner star blue.
:::

::: recap
At every party with six guests there are three who all know each other or three who are all strangers. With five guests this can be avoided.
:::
