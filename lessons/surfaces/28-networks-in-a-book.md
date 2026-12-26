---
title: Networks in a book
part: 6
blurb: All dots on the spine, the lines on pages. How many pages do you need?
---
Imagine a book. All dots of the {g:network} lie on its {g:spine}. Each line is drawn on *one* page. On no page may lines cross. How many {a:pages} do you need?

::: demo tg-book
The circle is the spine, bent round. Each colour is a page. Turn the pages one by one.
:::

If you may choose the order on the spine, you can save a lot. With one page you can draw only networks in which all dots lie on the outside. With two pages you can manage many planar networks, but not all.

How many do planar networks need? At first it was not even known whether a fixed number is enough. In 1986 Mihalis Yannakakis proved: {a:four} are enough. He also stated that some need four. But the proof of that never appeared in full. Only in 2020 was it supplied, by him and independently by a group of six others.

::: theorem The Four Page Theorem (Yannakakis)
Every {g:planar network} fits into a book with {a:four pages}. For some of them {a:three are not enough}.
:::

Where does one need this? In layers of printed circuits, and in computers that work with stacks: a page corresponds exactly to a stack from which you may only ever take the top item.

If you use *queues* instead of stacks, it becomes harder. That a fixed number is enough for all planar networks was only proved in 2019. The proof gives {a:49}. In 2026 a gap was found in an article that claimed 42. We only know for certain that the true number is between {a:4} and {a:49}.

::: precise
Book thickness (stack number) of planar graphs: exactly 4 (Yannakakis 1989 and 2020; Bekos, Kaufmann, Klute, Pupyrev, Raftopoulou and Ueckerdt 2020). $K_n$ needs $⌈n/2⌉$ pages for $n ≥ 4$. Queue number of planar graphs: at most 49 (Dujmović, Joret, Micek, Morin, Ueckerdt and Wood).
:::

::: quiz
What is not allowed to happen on a page?
- [x] Lines crossing
- [ ] Two lines starting at the same dot
> Lines on different pages do not disturb each other.

How many pages are enough for all planar networks?
- [ ] Two
- [x] Four
> And some really need all four.
:::

::: recap
In a book all dots lie on the spine, and lines do not cross on any page. Planar networks need at most four pages.
:::
