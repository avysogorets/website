---
title: Guess the larger number
solve: head
---

Each of two face-down cards has a different number on it. You reveal one at random. Can you then guess whether it is the larger of the two with probability greater than \(\tfrac{1}{2},\) whatever the numbers are?

## Solution

Draw a threshold \(T\) in advance from any distribution with positive density on the whole real line, and guess "larger" if the number you see exceeds \(T.\) Let the numbers on the cards be \(a<b.\) If \(a<T<b,\) the guess is always right; otherwise, it is right half of the time, regardless of the card revealed. ∎
