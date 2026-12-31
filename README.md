# Mathify

Courses for people who are not mathematicians, from first ideas to current research:

- **Algebraic geometry**, 36 lessons
- **Algebraic topology**, 35 lessons, including homotopy and homology
- **Differential geometry**, 35 lessons, from a bend in the road to curved space
- **Algebraic graph theory**, 34 lessons, from dots and lines to quantum walks
- **The ideas of Maryam Mirzakhani**, 28 lessons, from rubber bands to the theorems behind her Fields Medal
- **The continuum hypothesis**, 30 lessons, from Hilbert's hotel to the worlds of Gödel and Cohen
- **Topological graph theory**, 32 lessons, from three houses and three wells to maps on surfaces with holes
- **Knot theory**, 32 lessons, from a loop of string to the Jones polynomial, DNA and four dimensions
- **Algebraic combinatorics**, 33 lessons, from clever counting to numbers in boxes, lines in space and stacks of cubes
- **Complex analysis**, 33 lessons, from a number that means a quarter turn to wings, fractals and the zeta function
- **Thirty-two great problems**, thirty-two short courses with 5 lessons each, on famous problems for which solutions were announced in 2026, such as the Riemann hypothesis

**Read it here: https://rostam.github.io/mathify/**

Each lesson has a plain-language story, a figure to play with, the theorem, the idea of why it is true, and a short check. Blue always means algebra and pink always means a shape.

## Editing

Lessons are text files in `lessons/geometry/`, `lessons/topology/`, `lessons/differential/`, `lessons/graphs/`, `lessons/mirzakhani/`, `lessons/continuum/`, `lessons/surfaces/`, `lessons/knots/`, `lessons/combinatorics/`, `lessons/complex/` and `lessons/problems/`. After changing one, rebuild with Node (nothing to install) and commit the result:

```sh
node build.mjs                        # writes the site to docs/
python3 -m http.server -d docs 8000   # preview at http://localhost:8000
```

GitHub Pages serves the `docs/` folder. Do not edit it by hand, since each build replaces it.

| In a lesson file | Meaning |
| --- | --- |
| `$x^2 + y_1$` | maths |
| `{g:circle}`, `{a:degree}` | pink for shapes, blue for algebra |
| `::: theorem Name` ... `:::` | the highlighted theorem box |
| `::: demo name` ... `:::` | a figure from `assets/demos.js`, `assets/topology.js`, `assets/curvature.js`, `assets/network.js`, `assets/moduli.js`, `assets/infinity.js`, `assets/embed.js`, `assets/knots.js`, `assets/tableaux.js`, `assets/contour.js` or `assets/problems.js` (the snake game is in `assets/snaky.js`), with its caption |
| `::: precise`, `::: quiz`, `::: recap` | formal statement, questions, summary |

`extras.md` in each folder holds, for every lesson, why it matters and further theorems and lemmas. The build puts them into the lessons and into the list of theorems. `applications.md` is the page on uses. The open problems are in the last lesson of each course and carry a date, so please check them again from time to time.

The thirty-two short courses are described in `lessons/problems/problems.mjs`: the question, what is claimed, what has been checked and the sources. When something changes, edit that file and its date `checked`. The last lesson of each short course tells the same story, so look at it too. Inside these lessons `[text](@4.1)` links to lesson 1 of course 4.

The strategy in `assets/snaky.js` comes from [openai/math](https://github.com/openai/math) and is used under the Apache License 2.0 (`assets/snaky-LICENSE.txt`).

The front page sorts the courses into two groups. A new course needs a place in `GROUPS` in `build.mjs`, and the build stops if it has none. The moving circles at the top are in `assets/field.js`.

The fonts, Familjen Grotesk and Literata, are used under the SIL Open Font License.
