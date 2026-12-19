---
title: Lions and a sheep
solve: head
---

There are \(N\) lions and one sheep. Once a lion eats a sheep, it turns into one itself. No lion will eat a sheep if it thinks it will later be eaten by another lion. At all times, all lions know exactly how many other lions are remaining. Will the [original] sheep survive?

## Solution

If \(N=1,\) the lion eats the sheep. If \(N=2,\) whichever lion eats the sheep first would be eaten by the other lion, which then faces no risk at all. Thus, no lion will eat the sheep if and only if \(N\) is even. ∎
