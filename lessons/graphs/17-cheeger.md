---
title: Finding the weak spot
part: 3
blurb: How one eigenvalue shows where a network would fall apart.
---
Two groups of friends know each other only through two people. If you wanted to divide this network, you would know where to cut. But how can a computer find the place in a network with a million dots? The number of ways to split it is beyond all imagination.

::: demo cut
Add connections between the two halves. The colours are chosen by the eigenvector alone.
:::

Take the Laplacian from lesson 13 and its *second smallest* eigenvalue. Its pattern is the smoothest one that is not constant. It is positive on one part and negative on the other, and it changes sign where the connections are thin. So: colour by the sign, and you have a good cut.

Miroslav Fiedler studied this number in 1973. It is called the {a:algebraic connectivity}.

::: theorem Cheeger’s Inequality, for networks
The {a:second eigenvalue} is {a:small} exactly when the network has a {g:bottleneck}: a way to split it that cuts {g:few lines} compared with the size of the parts.
:::

"Exactly when" is the important part. A small value guarantees that there is a bottleneck, and a large value guarantees that there is *none*. So a single number can vouch for a network.

## Where it is used

- Dividing pictures into objects: the dots are pixels, and similar neighbours are joined.
- Finding groups in social networks, or families of genes.
- Splitting a large calculation among many computers so that they need to talk as little as possible.

::: precise
Let $h$ be the smallest ratio of cut edges to the sum of degrees on the smaller side, and $λ_2$ the second eigenvalue of the normalized Laplacian. Then $λ_2/2 ≤ h ≤ √(2λ_2)$.
:::

::: quiz
The second eigenvalue is zero. What does that mean?
- [x] The network is already in separate pieces
- [ ] The network is perfectly connected
> You can split it without cutting a single line.

How does the computer find the two groups?
- [x] It looks at where the second pattern is positive or negative
- [ ] It tries out all splits
> The pattern is quickly calculated, even for huge networks.
:::

::: recap
The second Laplacian eigenvalue measures how hard it is to split a network. Its pattern shows where.
:::
