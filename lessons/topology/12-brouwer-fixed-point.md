---
title: The point that does not move
part: 2
blurb: Brouwer’s theorem: stir as you like, one speck stays put.
---
Stir a cup of coffee and let it come to rest. Pretend the surface of the coffee is a disc and that no splashing occurred. Then at least {g:one speck} on the surface is exactly where it was before.

::: demo stir
Turn, squeeze and push. Look for the yellow speck.
:::

Here is another version. Crumple a map of your city and drop it anywhere in the city. Some point on the map lies exactly above the place it shows.

::: theorem Brouwer’s Fixed Point Theorem
Every {g:continuous map} from a {g:disc} to itself leaves {a:at least one point} where it is. The same holds for a solid ball in any dimension.
:::

## Why it is true

The proof is the first real success of our translation into algebra. Suppose some map moved *every* point.

1. For each point, draw an arrow from where it goes back through where it was, and on until it hits the rim. This sends the whole disc onto its rim, and points already on the rim stay there.
2. So we would have a way to press the disc onto its {g:rim} without tearing it.
3. Translate. The rim is a circle, whose group is {a:the whole numbers}. The disc has no holes, so its group is {a:zero}.
4. A loop once round the rim is "1". Move it into the disc: it becomes 0. Now press back onto the rim: it should be 1 again. But 0 can only become 0.

The algebra says no. So no such map exists. In step 4, a fact about infinitely many possible stirrings became the fact that 0 is not 1.

## Where it is used

John Nash used a relative of this theorem in 1950 to prove that every game with finitely many players and choices has a balanced strategy, from which nobody gains by changing alone. It earned him a Nobel Prize in economics.

Why must it be a disc? On a ring you can simply rotate everything a little, and every point moves. The hole makes room.

::: precise
A retraction $r$ from $D^2$ to $S^1$ would make the identity of $π_1(S^1) = ℤ$ factor through $π_1(D^2) = 0$. For $D^n$ use the homology group $H_{n-1}$ in place of $π_1$.
:::

::: quiz
Does the theorem hold for a circle (only the rim)?
- [ ] Yes
- [x] No, you can rotate it
> A rotation moves every point of a circle. The theorem needs the filled disc.

What contradiction drives the proof?
- [x] The number 1 would have to pass through 0 and come back as 1
- [ ] The disc would become too large
> The disc has no loops that could carry the information.
:::

::: recap
You cannot stir a disc so that everything moves. The proof turns the question into simple algebra with loops.
:::
