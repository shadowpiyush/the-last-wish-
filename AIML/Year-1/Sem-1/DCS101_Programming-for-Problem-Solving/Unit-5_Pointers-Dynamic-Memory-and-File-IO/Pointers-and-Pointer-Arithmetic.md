# Pointers and Pointer Arithmetic

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `DCS101` — Programming for Problem Solving
> - **Unit:** Unit 5 — Pointers Dynamic Memory and File IO
> - **Topic:** Pointers & Pointer Arithmetic (`&`, `*`, Scaled Pointer Arithmetic, `NULL`, `void*`, Double Pointers, Const Pointers, Relationship to Arrays)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A **pointer** is a variable whose value is the **memory address** of another variable. Mastering pointers unlocks dynamic data structures (linked lists, trees, graphs), zero-copy string/array processing, hardware register access, and pass-by-reference mutation.

```mermaid
flowchart LR
    P["int *p = &val<br/>(stored @ 0x7ff0)<br/>value = 0x1004"] ==>|"dereference *p"| V["int val = 42<br/>(stored @ 0x1004)"]
```

- **Address-of `&` vs Dereference `*`:** `&val` yields the *address* where `val` lives; `*p` fetches/writes the *contents* at that address.
- **Scaled Pointer Arithmetic:** Adding `1` to `T *p` does **NOT** add `1` byte—it adds **`sizeof(T)` bytes**!
  - If `int *p = 0x1000` (`sizeof(int) = 4`), then `p + 3 == 0x100C`!
  - Subtracting two pointers into the same array (`q - p`) yields the **element count** between them, *not* raw byte difference!
- **Array Equivalence:** `a[i]` is literally syntactic sugar for **`*(a + i)`**!
- **Special Pointers:**
  - **`NULL` pointer:** Guaranteed invalid address—always initialize unused pointers to `NULL` and check before dereferencing!
  - **`void *` (generic pointer):** Can hold any object address (returned by `malloc`), must be cast/typed before dereferencing.
  - **Double pointer `T **pp`:** Pointer storing the address of another pointer (used to modify caller pointers or build dynamic 2D matrices).

---

## 2. Original C Example — Array Traversal & Const Semantics

```c
#include <stdio.h>

int sum_array(const int *begin, const int *end) {
    int total = 0;
    for (const int *p = begin; p < end; p++) {
        total += *p; // Scaled step: advances by sizeof(int) bytes
    }
    return total;
}

int main(void) {
    int vals[] = {10, 20, 30, 40, 50};
    printf("Sum = %d | Elements = %td\n",
           sum_array(vals, vals + 5), (vals + 5) - vals); // Sum = 150 | Elements = 5
    return 0;
}
```

---

## 3. Practice Questions (Exam-Style)
1. Distinguish between `const int *p`, `int * const p`, and `const int * const p` (hint: read declarations **right-to-left**!).
2. If `double arr[10]` begins at address `4000` (`sizeof(double) = 8`), evaluate: (a) `arr + 4`, (b) `*(arr + 4)`, (c) `(arr + 7) - (arr + 2)`.
3. Describe **wild**, **dangling**, and **`NULL`** pointers and one coding habit that eliminates each bug.

---

## 4. Quick Revision Summary

- **Dereference size matches type:** `*p` reads/writes `sizeof(*p)` bytes.
- **Read right-to-left:** `const int *p` = pointer to constant `int`; `int * const p` = constant pointer to mutable `int`.
- **Common Exam Pitfalls:**
  - Assuming `sizeof(int *)` differs from `sizeof(double *)` (on a 64-bit machine, *every* object pointer occupies **8 bytes**!).
  - Comparing or subtracting pointers that point into *unrelated* arrays (undefined behavior!).

---

## 5. References & Further Reading

1. **cppreference (C Language)** — *Pointers & Pointer Arithmetic*. Official URL: https://en.cppreference.com/w/c/language/pointer
2. **NPTEL / SWAYAM** — *Problem Solving Through Programming in C*. Official URL: https://nptel.ac.in/
