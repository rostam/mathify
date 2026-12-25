---
title: The hotel that is always full
part: 1
blurb: A full hotel with infinitely many rooms still has space for you.
---
Imagine a hotel with rooms 1, 2, 3 and so on without end. Every room is taken. Then a new guest arrives. In an ordinary hotel that would be bad luck. Here the manager only makes an announcement: "Would every guest please move to the next room!"

::: demo cx-hotel
Choose who arrives, and see who moves where.
:::

The guest from room 1 goes to 2, the one from 2 goes to 3, and so on. Everybody has a room, and room 1 is free.

What if a bus with infinitely many people arrives? Then all guests move to the room with the *double* number. Now all odd rooms are free, and there are infinitely many of those.

David Hilbert told this story in a lecture in 1924. It shows what makes this infinity special: you can add to it, and it does not grow.

::: theorem The Hotel Theorem
Add {a:one}, a {a:million} or even {a:infinitely many} new members to a {g:list without end}. The result can again be written as {g:one list}, and its {a:size} has not changed.
:::

A collection that can be written as a list, first, second, third and so on, is called {g:countable}. Every member must appear at some finite place. The size of an endless list has a name of its own: {a:$ℵ_0$}, read "aleph zero". Aleph is the first letter of the Hebrew alphabet, and Cantor chose it.

::: precise
A set is countable if it injects into $ℕ$. $ℵ_0 = |ℕ|$. For cardinals: $ℵ_0 + n = ℵ_0 + ℵ_0 = ℵ_0$.
:::

::: quiz
The hotel is full and three new guests arrive. What can the manager do?
- [x] Ask everyone to move three rooms further
- [ ] Send the last three guests away
> There are no last guests. After the move, rooms 1, 2 and 3 are free.

What does countable mean?
- [ ] You can finish counting it
- [x] It can be written as a list in which each member has a place
> The list may be endless. But each single member is reached after finitely many steps.
:::

::: recap
Lists without end all have the same size, $ℵ_0$. Adding another list does not make it larger.
:::
