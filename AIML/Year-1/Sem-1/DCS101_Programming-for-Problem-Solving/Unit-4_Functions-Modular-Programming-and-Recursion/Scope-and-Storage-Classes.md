# Scope and Storage Classes in C

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `DCS101` — Programming for Problem Solving
> - **Unit:** Unit 4 — Functions Modular Programming and Recursion
> - **Topic:** Scope & Storage Classes (`auto`, `register`, `static`, `extern`, Lifetime, Linkage, Shadowing)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Every variable in C has **three orthogonal properties**:
1. **Scope** (*where* in source code its name is visible): block scope `{ }`, function scope, file scope (global), or function-prototype scope.
2. **Lifetime / Storage Duration** (*when* its memory exists during execution): automatic (stack), static (entire program run), or dynamic (heap via `malloc`/`free`).
3. **Linkage** (*whether* multiple `.c` source files refer to the same variable): none, internal (`static` global), or external (`extern`).

### The Four C Storage Classes Compared

| Keyword | Storage Area | Default Value | Scope | Lifetime |
|---|---|---|---|---|
| **`auto`** (default local) | Stack | Garbage (indeterminate!) | Block | Function/block run |
| **`register`** | CPU register (hint) | Garbage | Block | Function/block run |
| **`static`** (local) | Data / BSS segment | **`0`** | Block | Entire program |
| **`static`** (global) | Data / BSS segment | **`0`** | Current file only | Entire program |
| **`extern`** | Data / BSS segment | **`0`** (at definition) | Multi-file global | Entire program |

---

## 2. Original C Example — `static` Persistent Counter & Block Shadowing

```c
#include <stdio.h>

static int file_secret = 42; // Internal linkage: invisible to other .c files

int next_ticket(void) {
    static int counter = 100; // Initialized ONCE; persists across calls!
    return ++counter;
}

int main(void) {
    int x = 5;
    {
        int x = 99; // Shadows outer x inside this inner block only
        printf("Inner x = %d\n", x); // 99
    }
    printf("Outer x = %d\n", x);     // 5
    printf("Tickets: %d, %d, %d (secret=%d)\n",
           next_ticket(), next_ticket(), next_ticket(), file_secret); // 101, 102, 103
    return 0;
}
```

---

## 3. Practice Questions (Exam-Style)
1. Distinguish **scope**, **lifetime**, and **linkage** with one concrete C example where a variable is *alive* yet *out of scope*! *(Hint: a local `static` variable between calls!)*
2. Explain the two completely different roles of the **`static`** keyword on (a) a local variable inside a function and (b) a global variable/function at file scope.
3. Why is taking the address (`&r`) of a `register` variable forbidden in C?

---

## 4. Quick Revision Summary

- **`static` ≠ immutable:** In C, `static` controls *storage duration & linkage*, NOT read-only status (use `const` for immutability!).
- **`extern` declares, does NOT allocate:** Define a global in *one* `.c` file (`int g = 0;`) and reference it in others via `extern int g;`.
- **Common Exam Pitfalls:**
  - Assuming `auto` local variables start at `0` (they hold random garbage!).
  - Putting global variable *definitions* inside `.h` header files (causes duplicate-symbol linker errors!).

---

## 5. References & Further Reading

1. **cppreference (C Language)** — *Storage-Class Specifiers (`auto`, `register`, `static`, `extern`)*. Official URL: https://en.cppreference.com/w/c/language/storage_duration
2. **NPTEL / SWAYAM** — *Problem Solving Through Programming in C*. Official URL: https://nptel.ac.in/
