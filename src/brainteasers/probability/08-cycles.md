---
title: Large-cycle permutations
solve: paper
---

Find the number of permutations in \(S_n\) that have a cycle of length larger than \(n/2\). What's the probability that a random permutation in \(S_n\) has such a cycle as \(n\rightarrow\infty\)?

## Solution

Clearly, there can be at most one cycle of length larger than \(n/2\). Then, we can partition the collection of such permutations by the length \(k\) of their largest cycle, \(n/2 < k \leq n\). There are \(\binom{n}{k}\) ways to select elements for that cycle, \((k-1)!\) ways to arrange them within the cycle, and \((n-k)!\) ways to permute the remaining elements. This gives us \[\frac{n!}{k!(n-k)!}(k-1)!(n-k)!=\frac{n!}{k}\] permutations with a cycle of length \(k\). Hence, there are \(n!\sum_{k=n/2+1}^{n} \frac{1}{k} = n!(H_n-H_{n/2})\) such permutations in total where \(H_n\) denotes the \(n\)-th Harmonic number. For the second part, we need to evaluate \(\lim_{n\rightarrow\infty}(H_n-H_{n/2})\). Intuitively, this can be represented as the difference in the areas under the hyperbola \(1/x\) when \(x=n\) and \(x=n/2\), respectively. To show this formally, we take a step back and rewrite \[H_n-H_{n/2} = \sum_{k=1}^{n}\frac{1}{k}-\sum_{k=1}^{n/2}\frac{1}{k}=\sum_{k=n/2+1}^{n}\frac{1}{k}=\sum_{k=n/2+1}^{n}\frac{2}{n}\frac{n}{2k}.\] The factorization in the last step is needed to interpret the sum as a Darboux sum for the graph of \(f(x)=1/x\) over the interval \([1,2]\) partitioned into \(n/2\) chunks (width of each chunk is \(\frac{1}{n/2}\) and height of the \(i\)-th chunk is \(\frac{1}{1+\frac{i}{n/2}}\)). Clearly, this integral is \(\ln 2-\ln 1 = \ln 2.\) ∎
