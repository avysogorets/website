---
title: Identify the hiding employee
solve: head
---

Each employee of a large corporation has a badge with a unique integer ID number. Every time an employee enters or leaves the office building, they scan their badge at the gates, which gets registered in the daily logs. One day, exactly one employee stayed in the office overnight. Given the logs for that day, write an algorithm that finds the ID number of that employee in \(O(N)\) time and \(O(1)\) extra space where \(N\) is the total number of employees.

## Solution

One naive linear-time and linear-space solution would be to use a hash table to store the number of times each ID appears in the logs and then traverse all its key-value pairs to find the one unmatched ID. However, due to the constant-space constraint, we can't use a hash table. In fact, this constraint makes it clear that data structures are useless here, and instead, we should come up with a clever *operation* to apply to the IDs as we traverse the logs. Ideally, this operation should be commutative (so the order of logs does not matter) and, most importantly, every value should be its own inverse (so the second appearance of the same ID cancels out the first). Bitwise XOR is exactly such an operation: \(x\oplus x=0\). Provided that all IDs come in pairs except for one that appears only once, this ID equals the bitwise XOR of all IDs in the logs. ∎
