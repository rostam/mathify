---
title: Seven instead of eight
part: 3
blurb: Volker Strassen's surprise from 1969.
---
In 1969 Volker Strassen wanted to prove that 8 multiplications are necessary for small tables. He failed, for a good reason. **Seven are enough.**

The trick: do not multiply the numbers one by one. First add some of them up, multiply the sums, and then combine the seven results by adding and subtracting. It works out as if by magic.

::: demo px-seven
Go through the seven products. At the end the answer is the same.
:::

You do have to add more often: 18 times instead of 4. So why is it a gain?

Because it works for **tables of tables**. Cut a large table into four quarters and treat each quarter like one number. Then 7 large multiplications are enough instead of 8. Each of them is again done with 7 instead of 8, and so on. The saving repeats itself on every level.

::: theorem Strassen's Theorem (1969)
Two {g:2 × 2 tables} can be multiplied with {a:7} multiplications. So tables of size $n$ take only about {a:$n^{2.81}$} steps.
:::

For a table with 1,024 rows there are ten levels of quarters. Instead of $8^{10}$, about a billion, you need $7^{10}$, about 282 million multiplications.

::: precise
The exponent is $log_2 7 ≈ 2.807$. Shmuel Winograd showed in 1971 that 6 multiplications are not enough for $2 × 2$.
:::

::: quiz
Why does one saved multiplication matter so much?
- [x] The saving repeats at every level of a large table
- [ ] Additions are free
> 7 instead of 8, ten times in a row, is already almost four times less.

Could it be done with six?
- [x] No, that has been proved
- [ ] Nobody knows
> For 2 × 2 tables, seven is the best possible.
:::

::: recap
Two small tables need 7 multiplications, not 8. Repeated on every level, this beats the school method.
:::
