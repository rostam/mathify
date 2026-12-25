---
title: The rules of the game
part: 4
blurb: All of mathematics from nothing, with a handful of rules.
---
If you want to show that something *cannot* be proved, you must first say exactly what a proof may use. So we need the rules.

Around 1900 it turned out that "any collection you can think of" leads to contradictions. Bertrand Russell asked for the collection of all collections that do not contain themselves. Does it contain itself? If yes, then no, and the other way round. In 1908 Ernst Zermelo therefore wrote down which {g:sets} there are allowed to be. In the 1920s Abraham Fraenkel, Thoralf Skolem and others completed the list. Today it is called **ZFC**, where C stands for the axiom of choice.

::: demo cx-build
Everything starts with an empty box. Numbers are boxes that contain all earlier boxes.
:::

The rules say things like these:

- Two sets with the same members are the same set.
- There is an empty set.
- From sets you may form pairs, unions, and the set of all selections.
- From a set you may pick out all members that have a certain property.
- There is an infinite set.
- You may choose one member from each of infinitely many non-empty sets at once.

::: theorem One foundation for everything
{g:Numbers, shapes, functions and spaces} can all be built as {g:sets}. Practically every {a:proof in mathematics} can be written with the {a:rules ZFC} alone.
:::

So "cannot be decided with ZFC" is a strong statement. It means: not with *anything* that is used in ordinary mathematics.

::: precise
ZFC: extensionality, pairing, union, power set, infinity, separation, replacement, foundation and choice, in first-order logic with the one relation $∈$. Von Neumann: $0 = ∅$, $n + 1 = n ∪ {n}$, $ω = {0, 1, 2, …}$.
:::

::: quiz
How is the number 3 built from sets?
- [x] As a box containing 0, 1 and 2
- [ ] As three empty boxes side by side
> Two empty sets are the same set, so side by side they would count only once.

Why were rules needed at all?
- [x] Collections without rules led to contradictions
- [ ] Because students asked for them
> Russell’s collection is the best-known example.
:::

::: recap
ZFC is a short list of rules for sets. Practically all of mathematics can be built on it.
:::
