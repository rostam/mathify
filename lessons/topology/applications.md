---
title: What algebraic topology is used for
blurb: From brain cells to quantum materials, with the lesson behind each use.
---
Topology keeps only what survives stretching. That makes it useful wherever measurements are rough, or where a system has to work in spite of small errors. Each use below names the lesson that explains it.

## Try one: do the sensors cover the field?

Each dot is a sensor that can see a small disc around itself. The sensors do not know where they are. They only know which others are close by. Can they tell whether there is a gap?

::: demo persist
Give the sensors a longer range. A loop in the count means there may be a gap.
:::

Homology answers it (lesson 33). The list of who overlaps with whom is enough to find the holes. No map and no positions are needed.

## Medicine and biology

- **DNA.** When a cell copies its DNA, the strands become tangled and linked. Special enzymes cut and rejoin them, and knot theory helped to find out how (lesson 11). Several antibiotics and cancer drugs work by blocking these enzymes.
- **The brain.** Some brain cells of rats track where the animal is. In 2022 their joint activity was shown to have the shape of a doughnut (lesson 33).
- **Cancer research.** A group of breast cancers with very good survival was found in 2011 through the shape of patient data (lesson 33).

## Physics and materials

- **Materials that conduct only at the edge.** In some materials the current is set by a whole number that cannot drift, as in lesson 7. The Nobel Prize in Physics in 2016 was given for ideas of this kind. K-theory sorts such materials (lesson 31).
- **Quantum bits.** The states of one quantum bit form a sphere, and the Hopf fibration describes how they arise (lesson 25).
- **Fusion.** A magnetic field cannot lie smoothly along a ball without a gap, but it can along a doughnut (lesson 19).

## Computers and robots

- **Rotation in games and spacecraft.** Orientations are stored as points of a 3-dimensional sphere, two for each orientation (lesson 26). It avoids a jam that simpler methods run into.
- **Robot planning.** Suppose you want one rule that takes a robot from any position to any other and never jumps. It exists only if the space of positions can be squashed to a point (lesson 6). With holes you need several rules.
- **Networks of computers.** Some tasks cannot be done if computers may fail without warning. The proof looks for holes in the shape of all possible outcomes (lesson 13).

## Money, votes and sharing

- **Balance in games and markets.** John Nash proved with a fixed point theorem that every finite game has a balance point (lesson 12).
- **Fair division.** Two thieves want to share a necklace with $k$ kinds of beads. At most $k$ cuts are always enough, as long as there is an even number of each kind. The proof uses Borsuk–Ulam (lesson 20).

## The use inside mathematics

Topology supplied the notion of a hole to the rest of mathematics. Counting dots on clocks, solving equations with calculus, and number theory all use homology today. The [geometry course](algebraic-geometry.html) meets it in lessons 21, 25 and 32.
