---
title: Which solids are possible?
part: 5
blurb: Corners, edges and faces obey a hidden symmetry.
---
Is there a solid with 10 corners, 20 edges and 12 triangles as its faces? Euler’s formula says that corners minus edges plus faces is 2, and $10 - 20 + 12 = 2$. So does it exist? No! For triangles there is a second rule: each has three edges, and each edge belongs to two triangles, so 12 triangles make 18 edges.

::: demo ac-faces
Turn the solid. The small triangle of numbers takes differences.
:::

What about higher dimensions? There too one can count corners, edges, triangles, tetrahedra and so on. Which lists are possible? The numbers themselves look wild. But if you take *differences* cleverly, as in the demo, you get the {a:$h$-numbers}. And they are {a:the same from both ends}!

::: theorem The g-Theorem (Billera, Lee and Stanley, 1980)
For {g:solids of any dimension whose faces are all simplices}, the {a:$h$-numbers} are symmetric and rise up to the middle. Together with one further condition this says {a:exactly which lists are possible}.
:::

A simplex is a point, a line segment, a triangle, a tetrahedron and so on. The symmetry was found by Max Dehn and Duncan Sommerville at the start of the 20th century. Peter McMullen guessed the full answer in 1971.

The proof came from two sides. Louis Billera and Carl Lee *built* a solid for every permitted list. Richard Stanley showed that there are no others, and his idea was sensational. Each such solid has a partner in *algebraic geometry*, a curved space whose {a:holes} are counted precisely by the $h$-numbers. For the holes of such spaces the rules had been known for a long time.

And what if the surface is only crumpled, like a sphere that bounds no straight solid? Then there is no such partner. It took until December 2018 for Karim Adiprasito to announce a proof that the rules still hold.

::: precise
$∑ h_i x^{d-i} = ∑ f_{i-1}(x - 1)^{d-i}$. Dehn–Sommerville: $h_i = h_{d-i}$. With $g_i = h_i - h_{i-1}$ for $i ≤ d/2$, a sequence is the $h$-vector of a simplicial polytope iff $g$ is an M-sequence. Stanley’s proof applies the hard Lefschetz theorem to the associated toric variety.
:::

::: quiz
A solid has only triangles as faces, 8 of them. How many edges does it have?
- [x] 12
- [ ] 24
> 8 · 3 = 24 counts each edge twice.

What did Stanley see behind the $h$-numbers?
- [x] The holes of a space from algebraic geometry
- [ ] The weight of the solid
> For these the symmetry and the rise to the middle were known.
:::

::: recap
Clever differences turn the counts of corners, edges and faces into symmetric numbers. The g-theorem says which lists really occur.
:::
