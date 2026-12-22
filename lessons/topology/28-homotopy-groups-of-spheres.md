---
title: The table nobody can finish
part: 4
blurb: Homotopy groups of spheres, the wild heart of the subject.
---
Spheres are the simplest closed shapes. How can you wrap one around another? Here is the beginning of the answer.

::: demo spheres
Pick two dimensions. A number such as 12 means a group with 12 elements, and ℤ means the whole numbers.
:::

There are 12 ways to wrap a 6-dimensional sphere around an ordinary one. Why 12? There are 15 for dimension 10. The table looks like static, yet every entry is an exact fact about space.

## Some order in the chaos

**Below the diagonal: zero.** A smaller sphere always slips off.

**On the diagonal: ℤ.** Count how often you cover.

**The second and third rows agree** from size 3 on. That is the Hopf fibration.

**Along slanted lines, things settle down.** Look at the entries one step right of the diagonal: 0, ℤ, 2, 2, 2, 2 … From some point on they are always 2.

::: theorem Freudenthal’s Suspension Theorem (1937)
If you raise {g:both dimensions} by one, again and again, the {a:group} eventually {a:stops changing}.
:::

These steady values are called {a:stable} homotopy groups. They depend only on the {a:difference} between the two dimensions.

::: theorem Serre’s Finiteness Theorem (1951)
All homotopy groups of {g:spheres} are {a:finite}, except on the diagonal and in {a:one more place} for each sphere of even dimension.
:::

That other place for the ordinary sphere is Hopf's ℤ in size 3. For dimension 4 it is the ℤ×12 in size 7. Jean-Pierre Serre was 25 when he proved this, and it helped to win him the Fields Medal in 1954. He remains the youngest person to receive it.

## Why care?

By lesson 23, every shape is built by gluing cells along spheres. So this table is the list of all possible *joints* in the building set. And as lesson 34 will show, it even controls how many kinds of smooth sphere exist.

There are computer programs that can work out any single entry in principle, but in practice they are soon overwhelmed. No formula for the whole table is known, and nobody expects a simple one.

::: precise
$π_{n+k}(S^n)$ is independent of $n$ for $n > k + 1$; the common value is the stable stem $π_k^s$. $π_m(S^n)$ is finite unless $m = n$, or $n$ is even and $m = 2n - 1$, when it has rank 1.
:::

::: quiz
How many ways are there to wrap a 3-dimensional sphere around a 5-dimensional one, up to sliding?
- [x] Only the trivial one
- [ ] Infinitely many
> Smaller around bigger always slips off.

What does "stable" mean here?
- [ ] The wrapping cannot move
- [x] The group stays the same when both dimensions grow together
> After a while only the difference of the dimensions matters.
:::

::: recap
The homotopy groups of spheres are finite apart from a few exceptions, settle down along diagonals, and are otherwise a deep mystery.
:::
