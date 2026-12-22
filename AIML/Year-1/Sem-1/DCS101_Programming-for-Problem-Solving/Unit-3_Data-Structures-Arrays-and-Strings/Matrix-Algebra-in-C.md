# Matrix Algebra Operations in C

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `DCS101` — Programming for Problem Solving
> - **Unit:** Unit 3 — Data Structures Arrays and Strings
> - **Topic:** Matrix Algebra Operations (Addition, Subtraction, Transpose, Multiplication, Symmetry & Trace)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

2D arrays translate matrices directly into C code—powering finite-element solvers, image convolution filters, computer graphics transforms, and neural-network dense layers.

| Operation | Dimension Compatibility | Output Size | Time Complexity |
|---|---|---|---|
| **Addition / Subtraction** ($A \pm B$) | $A_{m\times n},\ B_{m\times n}$ (identical!) | $m \times n$ | $O(mn)$ |
| **Transpose** ($A^T$) | Any $A_{m\times n}$ | $n \times m$ | $O(mn)$ |
| **Multiplication** ($A \cdot B$) | $A_{m\times p},\ B_{p\times n}$ (inner match!) | $m \times n$ | $O(mpn)$ ($O(n^3)$ square) |
| **Trace** ($\operatorname{tr}(A)$) | Square $A_{n\times n}$ | Scalar | $O(n)$ |

$$C_{ij} = \sum_{k=0}^{p-1} A_{ik} B_{kj}, \qquad (A^T)_{ji} = A_{ij}$$

---

## 2. Original C Implementation — Matrix Multiplication & Transpose

```c
#include <stdio.h>
#define MAX 10

void multiply_matrices(int m, int p, int n,
                       const int A[MAX][MAX], const int B[MAX][MAX], int C[MAX][MAX]) {
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) {
            C[i][j] = 0; // Always initialize accumulator to zero!
            for (int k = 0; k < p; k++) {
                C[i][j] += A[i][k] * B[k][j];
            }
        }
    }
}

void print_matrix(int r, int c, const int M[MAX][MAX]) {
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) printf("%5d", M[i][j]);
        printf("\n");
    }
}

int main(void) {
    int A[MAX][MAX] = {{1, 2, 3}, {4, 5, 6}};        // 2 x 3
    int B[MAX][MAX] = {{7, 8}, {9, 10}, {11, 12}};   // 3 x 2
    int C[MAX][MAX];
    multiply_matrices(2, 3, 2, A, B, C);
    printf("Product A * B (2x2):\n");
    print_matrix(2, 2, C); // {{58, 64}, {139, 154}}
    return 0;
}
```

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Checking Compatibility & Cache-Friendly Loop Order
**Problem:** Verify whether $A_{2\times 3} \cdot B_{3\times 2}$ is valid, and explain why ordering loops `i → k → j` runs faster on modern CPUs than `i → j → k`.

**Solution:**
- Inner dimensions match (`3 == 3`) $\implies$ valid, result size **`2 × 2`**.
- In `i → k → j` order, `B[k][j]` is scanned sequentially across contiguous **row-major** memory bytes, maximizing CPU **cache-line hits** instead of striding vertically down columns!

### Practice Questions (Exam-Style)
1. Write a C function to check whether a square matrix $A_{n\times n}$ is **symmetric** ($A_{ij} = A_{ji}$) or **skew-symmetric** ($A_{ij} = -A_{ji}$ and diagonal $= 0$).
2. Write a C function to compute the **sum of both main and anti-diagonals** of a square matrix in $O(n)$ time (avoid double-counting the center cell when $n$ is odd!).
3. Write a program to multiply two dynamically sized matrices and print an error if `cols_A != rows_B`.

---

## 4. Quick Revision Summary

- **Zero-Initialize `C[i][j] = 0`!** Leaving `C` uninitialized adds products onto garbage stack memory!
- **Matrix Multiplication is NOT Commutative:** $AB \neq BA$ in general.
- **Common Exam Pitfalls:**
  - Swapping `m, p, n` loop limits in the triple loop.
  - Multiplying element-by-element (`A[i][j] * B[i][j]`) instead of row-by-column dot products.

---

## 5. References & Further Reading

1. **Jim Hefferon** — *Linear Algebra* (Matrix Operations). Official URL: https://hefferon.net/linearalgebra/
2. **NPTEL / SWAYAM** — *Problem Solving Through Programming in C*. Official URL: https://nptel.ac.in/
