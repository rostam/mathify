---
title: All puzzles are one puzzle
part: 4
blurb: The most famous question about computers.
---
Sudoku, timetables, routes, packing suitcases: do they have anything in common? In 1971 Stephen Cook, and independently Leonid Levin, found something astonishing. **Every puzzle whose solutions are easy to check can be rewritten as a puzzle with switches.**

::: demo px-translate
Choose a network to colour with three colours. See how it turns into switches and wishes.
:::

To colour a network, use three switches for each dot: "is it red", "is it blue", "is it yellow". The wishes say that every dot has a colour and that linked dots differ. Whoever solves the switches has coloured the network.

::: theorem The Cook–Levin Theorem (1971)
Every puzzle with {a:quickly checkable} solutions can be quickly translated into {g:3-SAT}.
:::

So 3-SAT is a champion. If you could solve it fast, you could solve *all* these puzzles fast. Such champions are called **NP-complete**, and thousands of them are known. They all stand or fall together.

Is there a fast way? That is the question **P or NP**. A million dollars has been offered for the answer. Nearly all experts believe that there is no fast way, and nobody can prove it.

::: precise
NP is the class of problems with certificates that can be verified in polynomial time. 3-SAT is NP-complete under polynomial-time reductions.
:::

::: quiz
What would a fast method for 3-SAT give us?
- [x] A fast method for every puzzle with easily checked solutions
- [ ] Only a fast method for switches
> Every other such puzzle can be translated into it.

Is the question P or NP decided?
- [x] No
- [ ] Yes, since 1971
> The new results in this course do not decide it either.
:::

::: recap
Every puzzle that is easy to check can be turned into 3-SAT. So one fast method would solve them all.
:::
