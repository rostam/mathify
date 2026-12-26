---
title: What all this is used for
blurb: From computer chips to hollow molecules, with the lesson behind each use.
---
Planar networks and separators are used every day. For surfaces with many handles there are fewer uses so far, and this page says so plainly.

## Try one: a molecule that must have twelve pentagons

::: demo tg-molecule
Turn the molecule. Count the pentagons, whichever one you choose.
:::

In 1985 chemists found a hollow molecule made of 60 carbon atoms. It looks like a football. Harold Kroto, Robert Curl and Richard Smalley received the Nobel Prize in Chemistry for it in 1996. In such molecules each atom has three neighbours, and the rings are pentagons and hexagons. From Euler’s formula it follows at once: there are *always exactly twelve* pentagons, no matter how large the molecule is (lessons 3 and 10).

## In computers and circuits

- **Circuit boards.** Wires on one layer must not cross. A board with several layers divides the network into planar parts, and holes lead from one layer to the next (lessons 5 and 29).
- **Chips.** The crossing lemma was found by Tom Leighton in order to estimate how much area a chip needs at least. Many wires need a lot of space, however cleverly one draws (lesson 27).
- **Stacks and queues.** How many pages a network needs says how many stacks a computer needs to work through it (lesson 28).
- **Protection against errors.** In a *surface code*, quantum computers store information in a net on a surface. How many protected units there are depends only on the number of holes. In practice a flat piece with a special edge is mostly used (lessons 13 and 16).

## For maps and routes

- **Finding routes.** Road networks are nearly planar and have good separators. Route planners make use of such cuts so that they do not have to search the entire map (lesson 25).
- **Dividing up radio frequencies.** Neighbouring transmitters should not use the same frequency. That is a colouring problem, though in practice usually one without a neat map (lessons 8 and 9).
- **Readable plans.** Programs that draw underground maps, family trees or diagrams of software test for planarity and place dots with springs or on grids (lessons 2 and 6).

## In engineering and pictures

- **Calculating bridges and aircraft.** The part is divided into a net of small pieces. Nested cutting saves an enormous amount of calculation (lesson 25).
- **Three-dimensional models.** In films and games surfaces are nets of triangles. Programs store for each dot or line what comes next in order, which is exactly a rotation system. Euler’s number is used to check that a model has no unwanted holes (lessons 13 and 15).

## In chemistry and biology

- **Linked molecules.** Chemists build molecules in the form of rings that are linked. The theorem on six dots says when links are unavoidable (lesson 26).
- **Strands and surfaces.** The folds of an RNA molecule can be ordered by the number of handles needed to draw its bonds without crossings. Most known folds need few (lesson 16).

## Within mathematics

- **Points and lines.** The crossing lemma solves puzzles about how often distances and lines can occur (lesson 27).
- **Fast methods for hard questions.** Many problems that are hopeless in general can be solved on networks of small tree-width or without a given minor (lessons 22 and 24).
- **Equations and nets on surfaces.** Certain drawings on surfaces, called *dessins d’enfants*, encode equations with whole numbers. Rotations describe both (lesson 15).

## And what is not useful (yet)?

The map colour theorem for surfaces with a hundred holes has no practical use that we know of. Neither has the question about Earth and Moon in its original form. The graph minor theorem promises fast methods, but the hidden numbers in it are so gigantic that nobody can use them directly. Their value lies in the ideas that were found on the way.
