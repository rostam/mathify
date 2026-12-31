---
title: Counting zeros without finding them
part: 4
blurb: Walk round a field, and you know how many wells are in it.
---
You want to know how many zeros a function has inside a circle. To find them would be hard. But you need not find them. Walk once around the circle, and look at how the *value* moves.

::: demo ca-count
On the left you walk, on the right walks the value. Count its rounds about 0.
:::

::: theorem The Argument Principle
While you walk once {g:around a region}, the {a:value} goes round 0 exactly as often as there are {g:zeros inside}, minus the number of poles.
:::

The reason is in lesson 2. A polynomial is a product of factors such as $z - a$. Each factor is an arrow from the zero $a$ to you. If $a$ is inside, this arrow makes a full turn while you walk. If $a$ is outside, it only sways back and forth. And in a product the {a:angles add up}.

## The dog and the lamp post

A person walks around a lamp post five times, with a dog on a leash. If the leash is always *shorter* than the distance to the lamp post, then the dog has gone round five times too. This is the theorem of Eugène Rouché from 1862. For $z^5 + z + 1$ on the circle of radius 2 the person is $z^5$, at distance 32, and the leash is at most 3 long. So all five zeros are inside.

## Is the bridge safe?

Whether a control system comes to rest or begins to swing depends on whether a function has zeros in the wrong half of the plane. In 1932 Harry Nyquist, an engineer at Bell Labs, turned this into a drawing: you measure a curve and count its turns around one point. Aircraft, power supplies and the cruise control in a car are still tested in this way. And with the same count one checks on a computer that no zero of the zeta function has been missed.

::: precise
For $f$ meromorphic with no zeros or poles on the simple closed curve $C$: $(1/2πi) ∮_C f'/f dz = N - P$, counted with multiplicity. Rouché: if $|g| < |f|$ on $C$ with $f$, $g$ holomorphic inside, then $f$ and $f + g$ have equally many zeros inside.
:::

::: quiz
The value goes round 0 three times. The function has no poles. What do you know?
- [x] There are three zeros inside
- [ ] There are three zeros on the circle
> They are counted with repetition: a double zero counts twice.

What does the arrow from an outside point to you do while you walk around?
- [ ] It makes a full turn
- [x] It sways, and ends without a full turn
> That is why zeros outside do not count.
:::

::: recap
How often the value goes round 0 tells you how many zeros are inside. You do not have to find a single one.
:::
