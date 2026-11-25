---
title: A deck of cards in a dark room
---

You are given a deck of \(N\) cards with exactly \(k\) cards oriented face-down and others oriented face-up. The value of \(k\) is known. You are in a completely dark room and there is no way to tell the orientation of any card in the deck. Split the deck into two not necessarily equal piles so that the number of cards face-down in each pile is the same.

## Solution

Take *any* \(k\) cards from the deck (with an unknown \(x\) of them face-down) and flip them. The remainder of the deck now has \(k-x\) cards face-down. The other part originally contained \(x\) cards face-down but after the flip it has become \(k-x\) as well. ∎
