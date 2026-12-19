---
title: Catch the rabbit
solve: head
---

A rabbit is initially sitting at some unknown integer \(a.\) Then, it starts jumping with a fixed step size \(s\) in a fixed direction. After each jump, you are allowed to pick one integer location and check if the rabbit is currently there. Suggest an algorithm that is guaranteed to catch the rabbit in finite time.

## Solution

![Search order over (a, s) pairs spiralling out from the origin](/blog/imgs/rabbit.webp){: .figure-float }

Let's factor the direction of the jumps into \(s\) by allowing it to be negative. Then, at any time \(t,\) the position of the rabbit is \(p(t)=a+st,\) so knowing both \(a\) and \(s\) is sufficient to catch the rabbit. Therefore, we just need to come up with a strategy to identify \((a,s),\) which we can do iteratively starting with \((0,0)\) and progressing away from the origin in the \((a,s)\)-space. One such strategy is shown in the picture (the star marks the true values of \(s\) and \(a\)). ∎
