---
title: An upper limit
part: 18
blurb: What was announced in 2026.
---
On 14 December 2026 OpenAI published four papers. The first is about Beal's question.

::: theorem Beal's conjecture (announced in 2026)
If {a:$x^i + y^j = z^k$} with powers of at least 3, then {g:$x$, $y$ and $z$} have a common prime factor.
:::

## First a ceiling, then a search

Numbers never end, so no computer can try them all. The proof therefore looks for {a:a ceiling}: it shows that an exception **cannot be large**. After that only finitely many cases are left, and a computer goes through them.

If at most one of the powers is a cube, the ceiling is {a:$2^{57}$}, a number with 18 digits. This is small enough, because high powers are rare.

::: demo px-rare
Raise the ceiling. How many candidates are there really?
:::

The ceiling comes from the same circle of ideas as [the proof of the abc conjecture](@7.5). Two cubes are the most stubborn case, and there the paper also uses results of other mathematicians.

## Has it been checked?

The conjecture has been checked by computer in Lean, and Fermat's Last Theorem along with it. Andrew Sutherland at MIT has run the checks again, and all passed. But note: **the computer proof takes a different route from the paper.** So it supports the statement and not the text. No expert review had been published by 23 December 2026.

The prize of one million dollars has not been awarded as far as we know. It requires a proof that has been reviewed and published.

## What is still open

- Is the list of the ten exceptions complete? That is not settled by this.
- Is there a short proof that people can follow?

::: quiz
What does the proof do with infinitely many numbers?
- [x] It shows that an exception cannot be large, and then searches
- [ ] It tries them all
> Above the ceiling there can be none, and below it one can look.

What is unusual about the computer check?
- [x] It takes a different route from the paper
- [ ] It failed
> It shows that the statement is right, but not that the paper is free of mistakes.
:::

::: recap
According to a paper from December 2026 Beal's conjecture is true. The proof sets an upper limit and tries the rest. The computer check passed.
:::
