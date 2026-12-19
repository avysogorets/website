---
title: A deck of cards in a dark room
solve: head
---

You are given a deck of \(N\) cards with exactly \(k\) cards face-down and the rest face-up. The value of \(k\) is known. You are in a completely dark room and there is no way to tell the orientation of any card in the deck. Split the deck into two (not necessarily equal) piles so that both piles have the same number of face-down cards.

## Solution

Take *any* \(k\) cards from the deck (with an unknown \(x\) of them face-down) and flip them. The rest of the deck has \(k-x\) face-down cards. The \(k\) cards you took had \(x\) face-down cards, so after the flip they have \(k-x\) as well. ∎
