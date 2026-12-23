---
title: Gaps between primes
part: 22
blurb: How far do small steps take you?
---
Primes are numbers such as 2, 3, 5, 7 and 11, which only 1 and the number itself divide. Imagine them as {g:stones in a river}. You start at 2 and may only make steps up to a fixed length. **How far do you get?**

::: demo px-jumps
Choose the longest step you can make. Where are you stuck?
:::

Sooner or later there is always a gap that is too wide. This is easy to prove. Do you want 10 numbers in a row without a prime? Multiply all numbers from 1 to 11. The result is divisible by 2, 3, 4 and so on up to 11. So if you add 2, it stays divisible by 2. If you add 3, it stays divisible by 3. In this way {a:10 numbers in a row} fall through.

::: theorem Gaps of any size
Between {g:neighbouring primes} there are {a:gaps as large as you like}.
:::

So on the number line nobody reaches infinity with steps of limited length. But what if the stones do not lie on a line but **in a plane**? Then you can walk around the gaps. This is the question of this course.

::: precise
For $n ≥ 2$ the numbers $n! + 2, n! + 3, …, n! + n$ are all composite. On average the gap near $x$ is about $ln x$ by the prime number theorem.
:::

::: quiz
Why does one get stuck on the number line?
- [x] There are arbitrarily large gaps
- [ ] There are only finitely many primes
> There are infinitely many primes, but the gaps become as wide as you like.

What is different in a plane?
- [x] You can walk around a gap
- [ ] There are no gaps
> There are gaps as well, but they do not necessarily block every way.
:::

::: recap
Between primes there are gaps of any size. So on a line you get stuck with limited steps.
:::
