---
title: A small town
part: 11
blurb: Clubs with only two members.
---
Let us make the clubs as small as possible: **two members each**. Then you can draw them. People are dots, and a club is a {g:line} between two dots.

What does a sunflower with three petals look like now? There are just two kinds.

- **A star:** three lines that meet in one dot. This dot is the core.
- **Three loose lines:** no two of them touch. The core is empty.

::: demo px-pairs
Tap two dots to join them. How many lines can you draw without a star of three and without three loose lines?
:::

Try it for a while. You will get to six, and then it stops.

::: theorem The first limit
If all clubs have {a:2 members}, then among {a:7 clubs} there are always three that form {g:a sunflower}. With 6 clubs you can still avoid it.
:::

The best answer consists of two separate triangles. Each dot has only two lines, so there is no star. And of three lines, two always lie in the same triangle, where they touch.

The surprising part is that the **number of people does not matter**. The town may have a million inhabitants. If the clubs are small and there are enough of them, a sunflower appears.

::: precise
Write $M_r(k)$ for the largest number of $k$-element sets without an $r$-sunflower. Then $M_3(1) = 2$ and $M_3(2) = 6$. Both can be checked by hand or by computer.
:::

::: quiz
What is a sunflower among clubs of two?
- [x] A star of three lines, or three loose lines
- [ ] A triangle
> In a triangle any two lines share a dot, but each time a different one.

Does a larger town help you to avoid sunflowers?
- [x] No, only the size and number of the clubs count
- [ ] Yes, there is more room
> More room even makes it easier to find three clubs that are separate.
:::

::: recap
With clubs of two, six are possible without a sunflower and seven are not. The size of the town plays no role.
:::
