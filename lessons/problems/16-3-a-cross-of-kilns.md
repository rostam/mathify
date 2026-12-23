---
title: A cross of kilns
part: 16
blurb: Zarankiewicz's plan.
---
Two rows are bad. Kazimierz Zarankiewicz had a better idea in the 1950s. Place the {g:kilns} on a horizontal line, half on the left and half on the right. Place the {g:yards} on a vertical line, half above and half below. Now join everything with straight tracks.

::: demo px-cross
Compare the two plans. How much does the cross save?
:::

The cross divides the sheet into four quarters. Tracks in different quarters never meet. So only small groups of tracks can cross.

::: theorem Zarankiewicz's plan
In the {g:cross}, $2s$ kilns and $2t$ yards give only {a:$s(s−1) × t(t−1)$} crossings.
:::

With 10 kilns and 10 yards that is 5 × 4 × 5 × 4 = 400, not 2,025.

Zarankiewicz believed that he had also proved that it **cannot be done better**. But around 1965 a gap was found in his proof. The plan was good, but nobody could show that it is the best. In 1970 Daniel Kleitman did it for up to 6 kilns with any number of yards. After that there was hardly any progress for decades.

::: precise
Zarankiewicz's conjecture: the crossing number of $K_{m,n}$ is the product of $⌊m/2⌋$, $⌊(m−1)/2⌋$, $⌊n/2⌋$ and $⌊(n−1)/2⌋$. Kleitman proved it if the smaller of $m$ and $n$ is at most 6.
:::

::: quiz
Why does the cross have fewer crossings?
- [x] Tracks in different quarters never meet
- [ ] The tracks are shorter
> Only within a quarter can tracks cross.

What was wrong with Zarankiewicz's proof?
- [x] It did not show that nothing better exists
- [ ] The plan had more crossings than he said
> The plan itself is fine. The gap was in the proof that it is best.
:::

::: recap
With kilns and yards on a cross there are far fewer crossings. For a long time it was open whether one can do still better.
:::
