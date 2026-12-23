---
title: A puzzle with switches
part: 4
blurb: The puzzle behind all puzzles.
---
Here is a row of switches. Each can be {a:on or off}. Then there is a list of wishes, for example: "switch 1 on, **or** switch 3 off, **or** switch 4 on". A wish is granted if at least one of its three parts is true. Can you grant all wishes at once?

::: demo px-switches
Flip the switches until every wish is granted.
:::

This puzzle is called **3-SAT**. The 3 stands for the three parts of a wish, and SAT is short for *satisfy*.

Notice two things that feel quite different.

- **Checking is easy.** If somebody shows you a solution, you go through the list, and in a moment you know whether it is right.
- **Finding is hard.** Each flip repairs one wish and may ruin another.

::: theorem The two sides of a puzzle
For 3-SAT a proposed {a:solution} can be {g:checked} in a time that grows only with the length of the list. To {g:find} one, no such fast way is known.
:::

This difference between checking and finding is the subject of the course. It appears everywhere: in timetables, delivery routes and computer chips. A finished timetable is easy to check. Making one is a nightmare.

::: precise
A 3-CNF formula is a conjunction of clauses, each a disjunction of at most three literals. 3-SAT asks whether some assignment makes it true.
:::

::: quiz
When is a wish granted?
- [x] When at least one of its three parts is true
- [ ] When all three parts are true
> The parts are joined by "or".

What is easy about this puzzle?
- [x] Checking a solution
- [ ] Finding a solution
> You only need to read the list once.
:::

::: recap
In 3-SAT, switches must grant a list of wishes. Checking a solution is easy, finding one seems hard.
:::
