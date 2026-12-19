---
title: Buy two, maybe get one free
solve: head
---

A corner store sells vapes for $30 apiece. If you buy two, you get to roll a die, and if it comes up 6, you get a third vape for free. What is the expected price per vape if you buy two?

## Solution

<div class="quiz" markdown="1">
<div class="quiz-step" data-step="q1">
<p class="quiz-q">Did you get \(60/\tfrac{13}{6}\approx\$27.69\)?</p>
<div class="quiz-choices" role="group" aria-label="Your answer">
<button type="button" data-show="natural" aria-pressed="false">Yes</button>
<button type="button" data-next="q2" aria-pressed="false">No</button>
</div>
</div>

<div class="quiz-step" data-step="q2">
<p class="quiz-q">Did you then get \(\tfrac{1}{6}\cdot 20 + \tfrac{5}{6}\cdot 30\approx\$28.33\)?</p>
<div class="quiz-choices" role="group" aria-label="Your answer">
<button type="button" data-show="literal" aria-pressed="false">Yes</button>
<button type="button" data-show="neither" aria-pressed="false">No</button>
</div>
</div>

<div class="quiz-step quiz-branch" data-step="natural" markdown="1">
That's a reasonable answer. But also note that with probability \(\tfrac{5}{6}\) you pay $30 per vape, and with probability \(\tfrac{1}{6}\) you pay $20 per vape. So isn't the average price, by definition of expectation, \[\frac{5}{6}\cdot 30 + \frac{1}{6}\cdot 20 \approx \$28.33?\]
</div>

<div class="quiz-step quiz-branch" data-step="literal" markdown="1">
Well, technically this is right: it's the expected value of the price per vape. But suppose rolling a 6 got you a million free vapes instead of one. The same formula would still put the average price above \(\tfrac{5}{6}\cdot 30 = \$25,\) even though nearly every vape you'd ever own came practically free.
</div>

<div class="quiz-step quiz-branch" data-step="neither" markdown="1">
Then your answer is probably off. Give it another try before opening the explanation.
</div>

<details class="quiz-more" markdown="1">
<summary>Explanation</summary>

Which number is the expected price per vape depends on how you read the question:

- *Per-vape price, averaged over vapes.* You spend $60 and expect to get \(\mathbb{E}X = \tfrac{13}{6}\) vapes, so \(60/\mathbb{E}X\approx\$27.69.\)
- *Per-vape price, averaged over purchases.* The receipt says \(60/X\) per vape, and \(\mathbb{E}[60/X]\approx\$28.33.\)

The first one is what we usually mean. If the store across the street sells vapes at a flat $28, the literal expected price here, $28.33, says go across the street. But here you expect to get \(\tfrac{13}{6}\) vapes for $60, and the same number of vapes across the street would cost about $60.67, so this store is the better deal.

The catch in \(\tfrac{5}{6}\cdot 30 + \tfrac{1}{6}\cdot 20\) is that the two outcomes don't contain the same number of vapes, yet they are weighted only by the odds of the die roll. Suppose rolling a 6 gets you a million vapes. Nearly every vape you own would then be practically free, yet \(\mathbb{E}[60/X]\) stays above \(\tfrac{5}{6}\cdot 30 = \$25.\)

This is an instance of the [inspection paradox](https://allendowney.blogspot.com/2015/08/the-inspection-paradox-is-everywhere.html), which shows up whenever things come in groups of different sizes and you can average either over the groups or over the things inside them. In the class size paradox, the average class size a university reports is smaller than the one its students experience: big classes contain more students, so a randomly chosen student is more likely to sit in one. Averaging your running pace over two runs of different lengths runs into the same issue. Here, the groups are receipts and the things inside them are vapes.

The question plainly asks for the average price; what it leaves open is what we average over: vapes, or the per-vape prices printed on receipts. In formulas, the difference is just the order of operations. Write \(f(x) = 60/x\) for the price per vape when you get \(x\) vapes. Then $27.69 is \(f(\mathbb{E}X)\): first average the number of vapes, then compute the price. And $28.33 is \(\mathbb{E}f(X)\): first compute the price on each receipt, then average. Since \(f\) is not linear, the two orders give different numbers.

This is also the familiar difference between the average of ratios and the ratio of averages: $28.33 averages the per-receipt ratios \(60/X,\) while $27.69 divides the average spending by the average number of vapes. In machine learning, the same split goes by [macro- and micro-averaging](https://scikit-learn.org/stable/modules/model_evaluation.html#multiclass-and-multilabel-classification). A macro-averaged metric, say precision, is computed for each class separately and then averaged, while a micro-averaged one pools the counts across all classes and computes a single ratio. In the macro average, a small class weighs as much as a big one, just as an unlucky receipt with two vapes weighs as much as a lucky one with three.

An unequivocal way to ask the question is how many vapes, on average, a dollar buys you. You get \(X\) vapes for $60, so that's \(\mathbb{E}[X/60],\) and since \(X/60\) is linear in \(X,\) the expectation moves inside the ratio: \(\mathbb{E}[X/60] = \mathbb{E}X/60,\) no matter which order you go in. ∎
</details>
</div>
