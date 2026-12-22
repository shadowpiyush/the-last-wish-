# Dynamic Memory Allocation in C

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `DCS101` — Programming for Problem Solving
> - **Unit:** Unit 5 — Pointers Dynamic Memory and File IO
> - **Topic:** Dynamic Memory Allocation (`malloc`, `calloc`, `realloc`, `free`, Stack vs Heap, Memory Leaks & Safety)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Fixed-size stack arrays (`int a[100]`) either waste memory when input is small (`n = 5`) or crash when input grows (`n = 1000`). **Dynamic Memory Allocation** (`<stdlib.h>`) requests exactly `n` elements at **runtime** from the **heap**—and places full responsibility on *you* to release every allocated block cleanly with `free()`!

```mermaid
flowchart LR
    subgraph Stack ["Stack (Automatic, Fast, Small)"]
        P["int *arr (8 bytes)"]
    end
    subgraph Heap ["Heap (Manual, Large, Flexible)"]
        B["n × sizeof(int) bytes<br/>from malloc / calloc / realloc"]
    end
    P ==> B
    B -. "free(arr); arr = NULL;" .-> R["Returned to OS / Allocator"]
```

### The Four `<stdlib.h>` Heap Functions

| Function | Signature | Initializes Memory? | Failure Return |
|---|---|---|---|
| **`malloc`** | `void *malloc(size_t bytes)` | **No** (garbage bytes!) | `NULL` |
| **`calloc`** | `void *calloc(size_t count, size_t size)` | **Yes** (all bits `0`!) | `NULL` |
| **`realloc`** | `void *realloc(void *ptr, size_t new_bytes)` | New tail uninitialized | `NULL` (old `ptr` stays valid!) |
| **`free`** | `void free(void *ptr)` | Releases block | — (`free(NULL)` is safe no-op!) |

---

## 2. Original C Example — Safe Resizable Array & Cleanup

```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    size_t n = 5;
    int *arr = calloc(n, sizeof *arr); // Preferred: avoids hardcoded type mismatch!
    if (!arr) { perror("calloc"); return 1; }

    for (size_t i = 0; i < n; i++) arr[i] = (int)((i + 1) * 10);

    // Grow safely via a TEMPORARY pointer (never overwrite arr directly!)
    size_t new_n = 8;
    int *tmp = realloc(arr, new_n * sizeof *arr);
    if (!tmp) {
        free(arr); // Old block is STILL valid and must be freed!
        return 1;
    }
    arr = tmp;
    for (size_t i = n; i < new_n; i++) arr[i] = (int)((i + 1) * 10);

    for (size_t i = 0; i < new_n; i++) printf("%d ", arr[i]);
    printf("\n");

    free(arr);
    arr = NULL; // Eliminates dangling-pointer risk
    return 0;
}
```

---

## 3. Practice Questions (Exam-Style)
1. Compare **stack** vs **heap** memory across lifetime, size limits, speed, fragmentation, and cleanup responsibility.
2. Explain the exact **memory leak** created by writing `arr = realloc(arr, bigger);` if `realloc` fails and returns `NULL`!
3. Write a C program to dynamically allocate an `R × C` 2D integer matrix as an array of row pointers, fill it, print it, and free *every* row before freeing the outer pointer array.

---

## 4. Quick Revision Summary

- **Rule of `free()`:** Every successful `malloc`/`calloc`/`realloc` must match **exactly one** `free()`, followed by `ptr = NULL;`.
- **Use `sizeof *ptr`:** Prevents mismatched size bugs if you ever change `int *` to `double *`.
- **Common Exam Pitfalls:**
  - **Double-free** (calling `free(p)` twice $\to$ heap corruption!).
  - **Use-after-free** (reading/writing `p[0]` after freeing `p`).
  - Forgetting to check for `NULL` after allocation.

---

## 5. References & Further Reading

1. **cppreference (C Language)** — *Dynamic Memory Management (`<stdlib.h>`)*. Official URL: https://en.cppreference.com/w/c/memory
2. **NPTEL / SWAYAM** — *Problem Solving Through Programming in C*. Official URL: https://nptel.ac.in/
