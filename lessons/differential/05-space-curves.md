---
title: Leaving the plane
part: 1
blurb: Two numbers describe every curve in space.
---
A roller coaster does more than bend. It also lifts out of its own plane, like a corkscrew. So a curve in space needs a second number.

- The {a:curvature} says how sharply it bends.
- The {a:torsion} says how quickly it twists out of the flat plane in which it is bending just now.

A flat curve has torsion zero. The simplest curve with both is the {g:helix}, the shape of a spring and of DNA.

::: demo helix
Change the radius and the climb. Drag to turn the picture.
:::

::: theorem The Fundamental Theorem of Space Curves
If you know the {a:curvature} and the {a:torsion} at every point, you know the {g:curve}. Any two curves with the same values are the same curve in different places, as long as the curvature is never zero.
:::

## Flying by numbers

Think of a pilot in thick cloud who gets only two instructions at each moment: "bend this much" and "twist this much". The theorem says that this is enough to fly the whole route. No map is needed.

If both numbers never change, the route is a helix. If the torsion is zero, it is a circle.

## A frame that travels along

The trick behind the proof is to carry three arrows along the curve: one forwards, one towards the inside of the bend, and one at right angles to both. Curvature and torsion say how fast this little frame turns. Film makers and game designers use such frames to steer a camera.

::: precise
With unit tangent $T$, normal $N$ and binormal $B$, the Frenet–Serret equations are $T′ = κN$, $N′ = -κT + τB$, $B′ = -τN$. A helix of radius $r$ that climbs $2πb$ in each turn has $κ = r/(r^2 + b^2)$ and $τ = b/(r^2 + b^2)$.
:::

::: quiz
A curve has torsion zero everywhere, and it is always bent. What do you know?
- [x] It lies flat in a plane
- [ ] It is a straight line
> No twisting means it never leaves the plane it started in.

Which curve has constant curvature and constant torsion, neither of them zero?
- [ ] A circle
- [x] A helix
> Every point of a spring looks like every other.
:::

::: recap
In space, bending and twisting are all there is. Those two numbers rebuild the whole curve.
:::
