---
title: A sum of normals
solve: head
---

Let \(X_1, X_2\sim\mathcal{N}(0,1)\) be independent normal variables, and let \(S=X_1+X_2.\) Assume we observe \(s = x_1+x_2 = 1.\) What can you say about the values \(x_1\) and \(x_2\)?

## Solution

![Joint density of two standard normals with the line x1 + x2 = 1](/blog/imgs/gaussian.webp){: .figure-float }

I don't particularly like the wording of this question (it sounds deliberately informal), but this is how it was asked during an interview. Once you know the answer, it is easy to reformulate the problem more rigorously, which takes some of its charm away. The informal language of the question hints towards a geometric argument. By visualizing the joint probability density function of two independent standard Gaussians and adding a linear constraint of \(x_2 = 1-x_1,\) we can see that \((0.5,0.5)\) is a reasonable estimate for \((x_1,x_2)\) because it has the largest value of the PDF among all points on the line. That is, we just found the mode of the conditional distribution \((X_1,X_2)|S=1.\) ∎
