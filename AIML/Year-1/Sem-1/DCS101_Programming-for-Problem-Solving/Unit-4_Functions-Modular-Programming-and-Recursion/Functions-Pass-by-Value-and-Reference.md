# Functions — Pass-by-Value vs Pass-by-Reference

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `DCS101` — Programming for Problem Solving
> - **Unit:** Unit 4 — Functions Modular Programming and Recursion
> - **Topic:** Pass-by-Value vs Pass-by-Reference (Modular Decomposition, Function Prototypes, Call Stack, Pointer Simulation of Reference in C)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A **function** encapsulates one cohesive task behind a clean input–output contract—enabling reuse, independent unit testing, and readable architecture instead of one giant 1,000-line `main()`.

Strictly speaking, **C passes ALL arguments by value**. To let a callee mutate a caller's variable ("pass-by-reference" semantics), we pass the **variable's memory address (`&x`) by value as a pointer (`int *p`)**, then dereference `*p` inside the callee!

```mermaid
flowchart LR
    subgraph Caller ["main() Stack Frame"]
        X["x = 10 @ 0x100"]
        Y["y = 20 @ 0x104"]
    end
    subgraph Val ["swap_value(a, b)"]
        A["a = 10 (copy)"]
        B["b = 20 (copy)<br/>Caller unchanged!"]
    end
    subgraph Ref ["swap_ref(&x, &y)"]
        PA["pa = 0x100 → *pa = 20"]
        PB["pb = 0x104 → *pb = 10<br/>Caller MUTATED!"]
    end
    Caller -.-> Val
    Caller ==> Ref
```

| Dimension | Pass-by-Value | Simulated Pass-by-Reference (Pointers) |
|---|---|---|
| What is copied? | Copy of the data value | Copy of the memory address |
| Modifies caller's variable? | **No** (isolated copy) | **Yes** (via `*ptr`) |
| Large struct efficiency | Slow (copies entire struct) | Fast (copies 8-byte pointer; add `const` for safety!) |
| Safety | Immune to accidental mutation | Guard against `NULL` pointers |

---

## 2. Original C Demonstration — Comparing Both Swap Versions

```c
#include <stdio.h>

void swap_value(int a, int b) {
    int tmp = a; a = b; b = tmp; // Swaps LOCAL copies only
}

void swap_ref(int *a, int *b) {
    if (!a || !b) return;
    int tmp = *a; *a = *b; *b = tmp; // Mutates caller's memory directly
}

int main(void) {
    int x = 10, y = 20;
    swap_value(x, y);
    printf("After swap_value: x=%d y=%d\n", x, y); // Still 10, 20!

    swap_ref(&x, &y);
    printf("After swap_ref:   x=%d y=%d\n", x, y); // Now 20, 10!
    return 0;
}
```

---

## 3. Practice Questions (Exam-Style)
1. Why must a **function prototype** appear before calling a function defined below `main()`?
2. Write a C function `stats(const int a[], int n, int *min_out, int *max_out, double *avg_out)` that returns **three results** simultaneously using output pointer parameters.
3. Explain why returning a pointer to a local stack variable (`int x = 5; return &x;`) causes a **dangling pointer** bug.

---

## 4. Quick Revision Summary

- **Read-only pointer contracts:** Use `const T *p` whenever passing a large array/struct solely to read it.
- **Arrays decay automatically:** Passing `int a[]` sends `&a[0]`, so functions *can* mutate array elements unless marked `const`.
- **Common Exam Pitfalls:**
  - Claiming C has native C++ reference syntax (`int &x`) — C uses **pointers** (`int *x`) and `&var` at the call site!
  - Dereferencing uninitialized or `NULL` pointers.

---

## 5. References & Further Reading

1. **cppreference (C Language)** — *Functions & Parameter Passing*. Official URL: https://en.cppreference.com/w/c/language/functions
2. **NPTEL / SWAYAM** — *Problem Solving Through Programming in C*. Official URL: https://nptel.ac.in/
