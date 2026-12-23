---
title: Fifty years of small steps
part: 3
blurb: A race for decimals.
---
After Strassen the race began. Year after year the record fell, first quickly, then slowly, and finally only in the fourth decimal place.

::: demo px-race
Move through the years.
:::

In 1990 Don Coppersmith and Shmuel Winograd reached 2.376. After that nothing happened for twenty years. Then came tiny steps: 2.3737, 2.3729, 2.3716, 2.3713.

## How do these methods work?

They are all relatives of the same idea. Look for a **larger object** that can be calculated cheaply and in which many matrix multiplications are hidden. It is like buying a whole crate at a bargain price, although you only want the bottles inside.

The larger objects are called **tensors**. You can picture one as a {g:cube of numbers}, just as a table is a square of numbers. Matrix multiplication itself is such a cube.

::: theorem Schönhage's insight (1981)
Several {g:matrix multiplications} together can be {a:cheaper} than each on its own.
:::

In 2014 and later, researchers proved that the usual crates can never bring the exponent down to 2. Something new was needed. In the same years AI programs began to look for savings for small tables. AlphaTensor did so in 2022 and AlphaEvolve in 2025.

::: precise
Coppersmith and Winograd use a tensor whose powers contain many independent matrix products (the laser method). Ambainis, Filmus and Le Gall showed in 2014 that this route cannot get below about 2.3078 from that tensor.
:::

::: quiz
What is the main idea of the record methods?
- [x] Hide many multiplications in one cheap object
- [ ] Use faster computers
> The exponent does not depend on the machine.

What was known about the usual crates?
- [x] They can never lead to exponent 2
- [ ] They always lead to exponent 2
> So the race had to change its method or stop.
:::

::: recap
For fifty years the exponent fell in ever smaller steps, to 2.3713. The methods hide many products in one cheap cube of numbers.
:::
