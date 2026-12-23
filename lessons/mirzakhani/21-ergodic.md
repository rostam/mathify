---
title: An earthquake visits everything
part: 5
blurb: How she tamed one motion by finding its twin.
---
Some motions come back again and again, like a clock. Others get everywhere and spend equal time in equal volumes, like a drop of milk stirred into coffee. These are called {a:ergodic}.

Let us see it on the simplest space of shapes, the flat tori of lesson 8. There is a motion, called the {g:horocycle flow}, that pushes a parallelogram sideways like a stack of cards.

::: demo horo
Make the path longer. Does it fill the whole space evenly?
:::

For this kind of motion, on spaces of *flat* surfaces, ergodicity was already known. It had been shown by Howard Masur and William Veech around 1982. For earthquakes, on *saddle* surfaces, nobody had an idea.

::: theorem Mirzakhani’s Earthquake Theorem (2008)
The {g:earthquake flow} and the {g:horocycle flow} are {a:the same motion in disguise}: there is a dictionary that translates {a:almost every} state of one into a state of the other. So the {g:earthquake flow} is {a:ergodic}.
:::

So almost every earthquake that runs forever brings the surface close to *every* possible shape, and spends the right share of its time near each.

## A bridge between two worlds

The dictionary joins {g:saddle geometry} with {g:flat geometry}. On one side there are curved surfaces with cracks, on the other flat sheets cut from paper. It is like finding out that two books in different languages tell the same story.

"Almost every" is important. We now know that no *continuous* dictionary of a natural kind exists. Francisco Arana-Herrera and Alex Wright showed this. The two motions are twins, but not identical.

::: precise
There is a measurable conjugacy $ML × T_g → QT_g$, equivariant under the mapping class group, between the earthquake flow and the Teichmüller horocycle flow. It sends a maximal lamination $λ$ and $X$ to the quadratic differential given by $λ$ and Thurston's horocyclic foliation $F_λ(X)$.
:::

::: quiz
What does ergodic mean?
- [x] The motion gets everywhere, and spends equal time in equal volumes
- [ ] The motion soon returns to its start
> Like milk stirred into coffee.

How did Mirzakhani prove that the earthquake flow is ergodic?
- [x] She found a dictionary to a motion for which it was known
- [ ] She followed one earthquake on a computer
> If two motions are the same in disguise, they share this property.
:::

::: recap
Almost every earthquake visits all shapes. The proof finds a hidden dictionary between saddle surfaces and flat surfaces.
:::
