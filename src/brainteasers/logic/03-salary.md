---
title: Find the average salary
solve: head
---

You and the other members of your team decide to figure out the average salary within your team. Suggest a procedure that does not involve any external or non-verbal means of communication (i.e., no computers, notes, etc.) that will let you collectively figure out the average salary while also not revealing anyone's salary to anyone else.

## Solution

Let the size of your team be \(N.\) Designate a person \(A_1\) to come up with some number, add their salary to it, and whisper the sum to person \(A_2.\) Next, the algorithm proceeds as follows: for all \(i\in\{2,3,\ldots,N\},\) person \(A_i\) adds their salary to the number they received from \(A_{i-1}\) and whispers the sum to person \(A_{i+1}.\) Finally, \(A_N\) whispers their sum to \(A_1,\) who subtracts their original number, divides by \(N,\) and announces the average salary. ∎
