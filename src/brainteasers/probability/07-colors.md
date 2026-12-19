---
title: Color changes
solve: paper
---

There are \(m\) red and \(n\) blue balls in a jar, and you take them out one by one. A color change occurs whenever two consecutive draws have different colors. Find the expected number of color changes as you draw all balls from the jar.

## Solution

In this problem, we need to find the expected number (count) of some events. Problems of this type can often be solved by defining indicator random variables for these simpler events and then using linearity of expectation to find the final answer. For this problem, we let \(X_i\) be the indicator variable with \(X_i = 1\) if the \(i\)-th drawn ball yields a color change (i.e., the \((i-1)\)-st ball is of the opposite color). Then, we are interested in \(\mathbb{E}\left[\sum_{i=1}^{m+n}X_i\right] = \sum_{i=1}^{m+n}\mathbb{E}X_i\) while \(\mathbb{E}X_i = \mathbb{P}(X_i=1).\) Thus, we just need to find the probability that the \(i\)-th drawn ball yields a color change. Intuitively, it should be equally likely to encounter a color change at any position \(i>1.\) To make it more rigorous, enumerate all balls in the jar and consider the space of all permutations \(S_{m+n}.\) For any pair of balls, there is the same number of permutations with these balls at position \((1,2)\) and at position \((i-1,i).\) Thus, \(\mathbb{P}(X_i=1) = \mathbb{P}(X_2=1) = \frac{2mn}{(m+n)(m+n-1)}\) for every \(i\geq 2\) (and \(X_1=0\)). Hence, the expected number of color changes is \((m+n-1)\cdot\frac{2mn}{(m+n)(m+n-1)} =\) \(\frac{2mn}{m+n}.\) ∎
