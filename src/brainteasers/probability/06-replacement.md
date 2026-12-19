---
title: Sampling with replacement
solve: head
---

There are \(N\) distinct objects that you sample \(k\) times with replacement. Let \(X\) be the number of distinct objects in your sample. Find \(\mathbb{E}X.\)

## Solution

Let \(Y_i\) (for \(i\in[N]\)) be the indicator of the event that the \(i\)-th object does not appear in the sample, and let \(Y\) be the number of objects that do not appear in the sample, so \(X=N-Y\) and \(Y=\sum_{i=1}^NY_i.\) By linearity of expectation, \[\mathbb{E}X=N-\sum_{i=1}^N\mathbb{E}Y_i=N-\sum_{i=1}^N\mathbb{P}(Y_i=1)=N-N(1-\frac{1}{N})^k\] since \(\mathbb{E}Y_i=(1-\frac{1}{N})^k.\) Hence, \(\mathbb{E}X=N-N(1-\frac{1}{N})^k.\) Note that when \(k=N\rightarrow\infty,\) the proportion of unique objects in the sample is \(\lim_{N\rightarrow\infty}\left[1-(1-\frac{1}{N})^N\right]=1-\frac{1}{e}\approx 63\%.\) ∎
