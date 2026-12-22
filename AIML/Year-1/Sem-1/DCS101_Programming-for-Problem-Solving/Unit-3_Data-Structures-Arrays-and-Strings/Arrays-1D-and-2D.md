# 1D and 2D Arrays

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `DCS101` — Programming for Problem Solving
> - **Unit:** Unit 3 — Data Structures Arrays and Strings
> - **Topic:** 1D & 2D Arrays (Contiguous Memory Layout, Indexing, Row-Major Address Formula, Linear/Binary Search, Bubble/Selection Sort)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

An **array** stores a fixed-size sequence of **same-type elements in strictly contiguous memory bytes**. Because every slot has identical width, jumping directly to element `a[i]` takes **$O(1)$ constant time** via simple offset arithmetic—no scanning required!

```mermaid
flowchart LR
    A["a[0]<br/>Base + 0"] --- B["a[1]<br/>Base + 4"] --- C["a[2]<br/>Base + 8"] --- D["a[3]<br/>Base + 12"] --- E["a[4]<br/>Base + 16"]
```

- **Zero-Based Indexing:** Valid indices for `int a[N]` are **`0` through `N - 1`**. Accessing `a[N]` or `a[-1]` reads/corrupts adjacent memory (**undefined behavior — C does NOT perform bounds checks!**).
- **2D Arrays (Row-Major Order in C):** `int M[R][C]` lays out row 0 completely, then row 1, then row 2 sequentially in RAM. That is why passing a 2D array to a function requires specifying the column count `C` (`void print(int M[][C], int r)`).

---

## 2. Memory Address Formulas

Let `Base` = starting byte address of element `[0]` (or `[0][0]`), and `s = sizeof(element_type)`:
- **1D Array `a[N]`:**
  $$\text{Addr}(a[i]) = \text{Base} + i \cdot s$$
- **2D Array `M[R][C]` (Row-Major — used by C/C++/Python NumPy default):**
  $$\text{Addr}(M[i][j]) = \text{Base} + (i \cdot C + j) \cdot s$$

---

## 3. Original C Example — Binary Search (Sorted 1D Array)

```c
#include <stdio.h>

int binary_search(const int a[], int n, int target) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2; // Prevents (lo + hi) overflow!
        if (a[mid] == target) return mid;
        if (a[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}

int main(void) {
    int scores[] = {14, 29, 41, 56, 68, 82, 95};
    int idx = binary_search(scores, 7, 68);
    printf("Index of 68: %d\n", idx); // Prints 4
    return 0;
}
```

---

## 4. Practice Questions (Exam-Style)
1. Given `double M[4][6]` starting at byte address `2000` (`sizeof(double) = 8`), calculate the exact byte address of `M[2][5]` in row-major order.
2. Compare **linear search** ($O(n)$) vs **binary search** ($O(\log n)$, requires sorted array!) on a 1,000,000-element sensor log.
3. Write a C program to reverse a 1D array **in place** using two indices (`left`, `right`) with $O(1)$ extra space.

---

## 5. Quick Revision Summary

- **Binary Search Midpoint:** Always write `lo + (hi - lo) / 2` instead of `(lo + hi) / 2`.
- **Array Name Decay:** In most expressions, `a` decays to a pointer to `a[0]` (`&a[0]`), so assigning `b = a;` is **illegal** in C—copy element by element!
- **Common Exam Pitfalls:**
  - Off-by-one loop `for (i = 0; i <= n; i++)` writing past the end of `a[n]`.
  - Using column-major address formula instead of **row-major** for C arrays!

---

## 6. References & Further Reading

1. **cppreference (C Language)** — *Array Declarations*. Official URL: https://en.cppreference.com/w/c/language/array
2. **Pat Morin** — *Open Data Structures* (Array-Based Lists). Official URL: https://opendatastructures.org/
3. **NPTEL / SWAYAM** — *Problem Solving Through Programming in C*. Official URL: https://nptel.ac.in/
