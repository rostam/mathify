---
title: Five colours are enough
part: 2
blurb: A failed proof with a brilliant idea in it.
---
A map is to be coloured so that neighbouring countries have different colours. In the language of dots: joined dots have different colours. How many colours do you need?

**Six are easy.** There is always a dot with at most five neighbours. Remove it, colour the rest, and put it back. Its at most five neighbours block at most five colours, and the sixth is free.

**Five need an idea.** What if the five neighbours have five different colours? Then you have to recolour. Alfred Kempe showed how in 1879.

::: demo tg-kempe
Choose a colour and tap a dot. Its whole chain swaps the two colours.
:::

Start at a dot and only walk over dots with two chosen colours, for example pink and blue. The dots you reach form a {g:Kempe chain}. Swap the two colours in the whole chain. The colouring is still correct!

Now look at the five neighbours in a circle around the dot. Try to swap the first with the third colour. This only fails if a chain joins the first neighbour to the third. But then this chain, together with the dot, forms a closed ring around the second neighbour. So no chain can lead from the second to the fourth, because it would have to cross the ring. Swap there, and a colour is free.

::: theorem The Five Colour Theorem (Heawood, 1890)
Every {g:planar network} can be coloured with {a:five colours} so that joined dots are different.
:::

Kempe even believed that he had proved it for *four* colours. For eleven years everyone believed him. Then Percy Heawood found the mistake: two swaps at once can get in each other’s way. He saved what could be saved, and that was five.

::: precise
Induction on the number of vertices. If the neighbours $v_1, …, v_5$ of $v$ in cyclic order have colours $1, …, 5$, a $(1, 3)$-chain from $v_1$ to $v_3$ and a $(2, 4)$-chain from $v_2$ to $v_4$ would have to cross, which contradicts planarity.
:::

::: quiz
What happens when you swap the two colours in a whole Kempe chain?
- [x] The colouring stays correct
- [ ] A new conflict arises at the end of the chain
> At the ends the neighbours have other colours, otherwise they would belong to the chain.

What was wrong with Kempe’s proof?
- [ ] The idea of the chains
- [x] Two swaps at the same time can disturb each other
> With one swap everything is fine. That is enough for five colours.
:::

::: recap
By swapping colours along chains one can always free a colour. That proves that five colours are enough.
:::
