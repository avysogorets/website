---
title: Number of cars in a circular train
solve: head
---

You enter one of the cars of a circular train (the first car is chained up with the last car; the number of cars is finite). Each car is equipped with a light switch and a corresponding light bulb. You are allowed to move between cars and interact with the switches, which are initially in arbitrary positions. Develop an algorithm that correctly identifies the total number of cars in the train in finite time.

## Solution

Turn off the light in the first car. The strategy is to progress in one direction relative to the first car, turning lights on along the way and coming back to check if the first car still has its light off. More precisely, the algorithm is to (1) walk in one direction until you encounter a car with a light off; assume this happens \(M\) cars down, (2) turn the light in that car on and return to the original car, (3) if the light there is still off, go back to step (1). Otherwise, the last car you visited must be the first car; return \(M.\) ∎
