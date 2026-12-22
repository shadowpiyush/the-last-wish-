# Nested Iteration

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `DCS101` — Programming for Problem Solving
> - **Unit:** Unit 2 — Control Flow and Conditional Statements
> - **Topic:** Nested Iteration (2D Grids, Pattern Printing, Nested Search, Time Complexity Intuition)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A **nested loop** places one complete inner loop inside the body of an outer loop. For every *single* tick of the outer index `i`, the inner index `j` executes its **entire** cycle from start to finish. Nested iteration naturally models **rows × columns**, **matrices**, **pairwise comparisons**, **image pixels**, and **pattern printing**.

```mermaid
flowchart TD
    O["Outer Loop: row i = 1..R"] --> IN["Inner Loop: col j = 1..C"]
    IN --> P["Execute Work for (i, j)"]
    P --> IN2{"More cols?"}
    IN2 -- "Yes" --> IN
    IN2 -- "No" --> NL["End row (e.g., print '\\n')"] --> O2{"More rows?"}
    O2 -- "Yes" --> O
    O2 -- "No" --> D(["Done — Total: R × C steps"])
```

- **Time-Complexity Intuition:**
  - Two full loops of length $n$: **$O(n^2)$** steps ($n=1000 \to 10^6$ ops!).
  - Triangular inner loop (`j <= i`): $\sum_{i=1}^n i = \frac{n(n+1)}{2} \in \mathbf{O(n^2)}$.
  - Three nested loops (standard matrix multiplication): **$O(n^3)$**!
- **Breaking Out of Nested Loops:** A single `break;` exits **only the inner loop**! To escape multiple levels cleanly, use a flag variable (`int found = 0;`) or wrap the loops inside a function and `return`.

---

## 2. Original C Examples — Pascal's Triangle & Twin-Prime Finder

```c
#include <stdio.h>

int main(void) {
    int rows = 5;
    // Prints Pascal's Triangle in O(rows^2) without factorial overflow
    for (int i = 0; i < rows; i++) {
        for (int s = 0; s < rows - i - 1; s++) printf("  ");
        long val = 1;
        for (int j = 0; j <= i; j++) {
            printf("%4ld", val);
            val = val * (i - j) / (j + 1);
        }
        printf("\n");
    }
    return 0;
}
```

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Exact Iteration Count
**Problem:** How many times does `"X"` print in:
```c
for (int i = 1; i <= n; i++)
    for (int j = i; j <= n; j++)
        printf("X");
```
**Solution:**
- `i = 1`: `n` times; `i = 2`: `n - 1` times; ...; `i = n`: `1` time.
- Total = $n + (n-1) + \cdots + 1 = \mathbf{\frac{n(n+1)}{2}}$. For $n = 6$, prints **21** times!

### Practice Questions (Exam-Style)
1. Print a hollow diamond pattern of height $2n - 1$ using spaces and `*` characters.
2. Print all prime numbers between `2` and `N` using nested loops with the $\sqrt{k}$ early-stop optimization.
3. Explain why putting invariant expressions outside the inner loop improves runtime noticeably for large `n`.

---

## 4. Quick Revision Summary

- **Distinct Index Names:** Never reuse `i` for both outer and inner loops!
- **Count Rule:** Independent loops multiply ($R \times C$); triangular loops give $\frac{n(n+1)}{2}$.
- **Common Exam Pitfalls:**
  - Forgetting `printf("\n");` after the inner loop ends (entire grid collapses onto one line!).
  - Expecting `break;` inside the inner loop to exit the outer loop too.

---

## 5. References & Further Reading

1. **OpenStax (Rice University)** — *Introduction to Computer Science* (Nested Loops & Complexity). Official URL: https://openstax.org/details/books/introduction-computer-science
2. **NPTEL / SWAYAM** — *Problem Solving Through Programming in C*. Official URL: https://nptel.ac.in/
