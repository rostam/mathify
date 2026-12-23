---
title: Dots and lines
part: 1
blurb: What a network is, and when two of them are the same.
---
Friends on a website, airports and flights, atoms in a molecule, words that appear together. Strip away the details, and each of these is a set of {g:dots} with {g:lines} between some of them. Mathematicians call it a {g:graph}. In this course we also say *network*.

Only one thing counts: *who is joined to whom*. It does not matter where you draw the dots, or whether the lines are straight.

::: demo morph
Move the slider. It is the same network all the time.
:::

The number of lines at a dot is its {a:degree}. In a network of friends, it is the number of friends you have.

::: theorem When two networks are the same
Two {g:networks} are {a:the same} if you can match up their dots so that {g:joined dots go to joined dots}, and unjoined to unjoined.
:::

## Easy to say, hard to check

With 10 dots there are already more than three million ways to match them up. With 60 dots there are more ways than atoms in the universe. So trying them all is hopeless.

That is where algebra comes in. The plan of this course is to turn a network into {a:numbers}, and then ask the numbers. If the numbers of two networks differ, the networks are different. And the numbers will tell us much more: how well connected a network is, how fast news spreads in it, and how many colours it needs.

::: precise
A graph $G$ is a set $V$ of vertices with a set $E$ of unordered pairs of vertices, the edges. An isomorphism is a bijection of vertices that preserves edges and non-edges.
:::

::: quiz
You draw a network again with all the dots in other places. Is it a different network?
- [ ] Yes
- [x] No
> Only the connections count, not the drawing.

Two networks have the same number of dots and lines. Must they be the same?
- [ ] Yes
- [x] No
> A path of four dots and a star of four dots both have three lines, but the star has a dot of degree 3.
:::

::: recap
A network is just dots and connections. The hard question is when two of them are the same, and algebra will help.
:::
