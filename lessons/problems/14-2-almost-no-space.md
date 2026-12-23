---
title: Almost no space
part: 14
blurb: Besicovitch's trick.
---
In 1919 Abram Besicovitch, working in Russia during the civil war, found something that sounds impossible: **there is no smallest area**. A needle can be pointed in every direction in a set that has {a:area zero}.

Here is the trick. Take a triangle. From its tip needles go to all points of the base. Now cut it into narrow strips and **push them over one another**. Every strip keeps its needles, for moving does not change a direction. But the strips overlap, and the total area shrinks.

::: demo px-strips
Cut the triangle into more strips. All directions remain, and the area shrinks.
:::

The strips spread out at the top like the branches of a tree. With more and more strips the area can be made as small as you like.

::: theorem Besicovitch's Theorem (1919)
There are {g:flat sets} of {a:area 0} that contain a needle of length 1 in every direction.
:::

Such sets are called **Kakeya sets**. And the needle can really be turned as well: with tricks for moving to parallel places, any area above zero is enough, however small.

So the original question has a strange answer: there is no smallest area. And mathematicians began to ask a finer question. If the area is zero anyway, **how thin can such a set really be?**

::: precise
A Kakeya set in $R^n$ contains a unit segment in every direction. For every $n ≥ 2$ there are Kakeya sets of Lebesgue measure zero. The construction by overlapping triangles was simplified by Perron in 1928.
:::

::: quiz
Why does the area shrink?
- [x] The strips are pushed over one another
- [ ] The strips are thrown away
> No strip is lost, and so no direction is lost.

What is a Kakeya set?
- [x] A set with a needle in every direction
- [ ] A set with a hole
> Some of them have area zero.
:::

::: recap
By cutting and overlapping one finds sets of area zero that contain a needle in every direction. There is no smallest area.
:::
