---
title: Seven shuffles
part: 28
blurb: The most famous answer.
---
Back to the real riffle. In 1992 Dave Bayer and Persi Diaconis calculated exactly how well a deck is mixed after each shuffle. Diaconis had been a magician before he became a mathematician.

They count {a:rising runs}. Lay down the deck and look for card 1, then card 2 behind it, then card 3 behind that, and so on until you must start again at the front. In the old order there is {g:one} run. A riffle can at most {a:double} the number of runs.

::: demo px-cutoff
Choose the number of shuffles and the size of the deck. How far are you from the perfect mix?
:::

::: theorem Seven shuffles (Bayer and Diaconis, 1992)
For {g:52 cards} the distance stays near 100 percent for four shuffles, and then it falls: after {a:7 riffles} it is 33 percent, and with each further one it is about half as large.
:::

So "seven shuffles are enough" is a good rule. It is striking how **sudden** this is. For a long time nearly nothing happens, and then quickly nearly everything. This is called a cutoff, a relative of [the threshold](@27.2).

::: precise
After $k$ riffles an order with $r$ rising runs has probability $C(2^k + n − r, n) / 2^{kn}$. The Eulerian numbers count the orders with $r$ runs. The cutoff lies at about $(3/2) log_2 n$ riffles.
:::

::: quiz
What does a riffle do with the number of runs?
- [x] It doubles it at most
- [ ] It always halves it
> So after 5 riffles there are at most 32 runs, too few for most orders.

What is a cutoff?
- [x] For a long time little happens and then all at once much
- [ ] The deck is cut into two halves
> It is like with the threshold in percolation.
:::

::: recap
After seven riffles a deck of 52 cards is well mixed. Before that surprisingly much of the old order remains.
:::
