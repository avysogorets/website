---
title: A hundred prisoners
solve: head
---

There are a hundred prisoners with unique identifiers from \(1\) to \(100\) in one room. A second room has \(100\) identical boxes, each with a unique identifier from \(1\) to \(100\) hidden inside. One by one, the prisoners enter the second room and may check up to \(50\) boxes to find their identifier. If all prisoners succeed, they are set free; otherwise, they all die. Suggest a strategy that will maximize the odds of survival.

## Solution

As a first baseline, let's compute the odds of survival when each prisoner checks half of the boxes randomly. Clearly, the probability that all \(100\) prisoners succeed is just \(\left(\frac{1}{2}\right)^{100}\). However, we can do better, considerably better. One slight improvement that most easily comes to mind is to partition boxes into two subsets of \(50\) and ask prisoners to alternate between the two subsets. In this case, provided that all previous prisoners succeed, the subsequent prisoner will find his box with probability \(\frac{50}{99}\), bumping the overall success probability to \(\frac{1}{2}\left(\frac{50}{99}\right)^{99}\). This is a significant improvement, but the probability is still vanishingly small. The key to a much better solution is to focus on the emergent structures of the random box arrangement itself. If a prisoner with identifier \(i\) starts with the \(i\)-th box and then sequentially checks the boxes in positions indicated by the number found inside the previously opened one, the prisoner will effectively traverse the cycle containing his own box and, hence, will succeed if that cycle has length \(50\) or less. If all prisoners use this strategy, they will all succeed if and only if the box arrangement has no cycle longer than \(50,\) which happens with probability \(1-H_{100}+H_{50}\approx 1-\ln 2 \approx 0.31\) according to the [*large-cycle*](#cycles) problem. ∎
