# Recursive Algorithms

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `DCS101` — Programming for Problem Solving
> - **Unit:** Unit 4 — Functions Modular Programming and Recursion
> - **Topic:** Recursive Algorithms (Base Case, Recursive Step, Call Stack Execution, Factorial, GCD, Tower of Hanoi, Recursion vs Iteration)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A **recursive function** solves a problem by reducing it into **strictly smaller self-similar subproblems** until hitting a trivial **base case** that returns directly without further calls. Every active call pushes its own private frame (parameters + locals + return address) onto the **LIFO call stack**.

```mermaid
flowchart TD
    F4["fact(4) = 4 × fact(3)"] --> F3["fact(3) = 3 × fact(2)"]
    F3 --> F2["fact(2) = 2 × fact(1)"]
    F2 --> F1["fact(1) = 1 (Base Case!)"]
    F1 -. "returns 1" .-> F2
    F2 -. "returns 2" .-> F3
    F3 -. "returns 6" .-> F4
```

### Mandatory Laws of Correct Recursion
1. **Base Case:** At least one stopping condition that does *not* call itself.
2. **Progress:** Every recursive call shrinks the problem strictly toward the base case (otherwise **stack overflow**!).
3. **Trust the Contract:** Assume the recursive call correctly solves the smaller instance.

### Recursion vs Iteration

| Feature | Recursion | Iteration (`for`/`while`) |
|---|---|---|
| Memory overhead | $O(\text{depth})$ call-stack frames | $O(1)$ constant variables |
| Expressiveness | Natural for trees, divide-and-conquer, Hanoi | Cleaner & faster for linear sequences |
| Risk | Stack overflow on huge depth | Infinite loop if update missing |
| Naive Fibonacci cost | **$O(2^n)$** (massive recomputation!) | **$O(n)$** (linear!) |

---

## 2. Original C Examples — Euclid GCD & Tower of Hanoi

```c
#include <stdio.h>

int gcd(int a, int b) {
    if (b == 0) return (a < 0) ? -a : a;
    return gcd(b, a % b); // Strictly shrinks second argument!
}

void hanoi(int n, char src, char aux, char dst) {
    if (n == 0) return;
    hanoi(n - 1, src, dst, aux);
    printf("Move disk %d: %c -> %c\n", n, src, dst);
    hanoi(n - 1, aux, src, dst);
}

int main(void) {
    printf("GCD(84, 30) = %d\n", gcd(84, 30)); // 6
    printf("Tower of Hanoi (3 disks — %d moves):\n", (1 << 3) - 1);
    hanoi(3, 'A', 'B', 'C');
    return 0;
}
```
*Closed-form move count for Tower of Hanoi:* $T(n) = 2T(n-1) + 1 \implies \mathbf{T(n) = 2^n - 1}$ moves!

---

## 3. Practice Questions (Exam-Style)
1. Trace the exact call stack depth and return sequence of `gcd(48, 18)`.
2. Write a recursive **binary search** function and state its recurrence relation ($T(n) = T(n/2) + O(1) \implies O(\log n)$).
3. Explain why naive recursive Fibonacci `fib(n-1) + fib(n-2)` becomes painfully slow around `n = 45`, and how **memoization** cuts it down to $O(n)$.

---

## 4. Quick Revision Summary

- **No Base Case = Crash:** Missing or unreachable base case guarantees **stack overflow (segmentation fault)**.
- **Tail Recursion:** When the recursive call is the *very last* operation (like `gcd`), smart compilers optimize stack growth away completely!
- **Common Exam Pitfalls:**
  - Computing `fib(n)` recursively without realizing it runs in exponential $O(\phi^n)$ time!
  - Confusing `n--` (post-decrement: sends *unchanged* `n`, infinite recursion!) with `n - 1` inside recursive calls.

---

## 5. References & Further Reading

1. **MIT OpenCourseWare** — *6.006 Introduction to Algorithms (Recursion & Recurrences)*. Official URL: https://ocw.mit.edu/
2. **NPTEL / SWAYAM** — *Problem Solving Through Programming in C*. Official URL: https://nptel.ac.in/
