---
title: Sums without end
part: 2
blurb: How to tell a thick set from a thin one.
---
How do you measure a set that gets thinner and thinner? Paul Erdős suggested a beautiful test: **turn every number upside down and add.**

Take all the numbers: $1 + 1/2 + 1/3 + 1/4 + …$ The pieces get tiny. Even so, the sum grows beyond every limit, though very slowly.

Now take only the squares: $1 + 1/4 + 1/9 + 1/16 + …$ This sum stops growing. It never passes 1.645.

::: demo px-endless
Go further out. Which sums keep growing?
:::

So there are two kinds of sets.

- **Thick sets**: the sum of the upside-down numbers grows without end.
- **Thin sets**: the sum stays below some limit.

And the primes? Leonhard Euler showed in 1737 that their sum has no limit. It grows incredibly slowly. When you have added all primes up to a million, it is still below 3. But it never stops.

::: theorem Euler's Theorem on primes (1737)
The sum {a:$1/2 + 1/3 + 1/5 + 1/7 + 1/11 + …$} over all primes grows beyond every limit. So the primes are a {g:thick set}.
:::

Now you can state the question of Erdős in one line.

**Does every thick set contain evenly spaced runs of every length?**

::: precise
A set $A$ is called large if the sum of $1/a$ over all $a$ in $A$ diverges. For the primes up to $x$ the sum is about $log log x + 0.2615$.
:::

::: quiz
Is the set of square numbers thick or thin?
- [x] Thin
- [ ] Thick
> The sum of the upside-down squares stays below 1.645.

What is special about the primes?
- [x] Their share goes to zero, and still they are a thick set
- [ ] They have a fixed share
> That is why the question of Erdős is about them too.
:::

::: recap
Turn the numbers upside down and add. If the sum has no limit, the set is thick. The primes are thick, the squares are thin.
:::
