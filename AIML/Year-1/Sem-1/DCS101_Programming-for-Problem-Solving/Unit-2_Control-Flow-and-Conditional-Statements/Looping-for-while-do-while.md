# Looping — For, While, and Do–While

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `DCS101` — Programming for Problem Solving
> - **Unit:** Unit 2 — Control Flow and Conditional Statements
> - **Topic:** Looping (`for`, `while`, `do-while`, `break`, `continue`)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

**Loops** automate repetition over arrays, sensor streams, numerical iterations, and user menus. Every well-formed loop manages **three elements**: initialization, continuation condition, and state update (progress toward termination).

| Loop Type | Check Timing | Minimum Runs | Best Engineering Use Case |
|---|---|---|---|
| **`for`** | Entry-controlled (top) | `0` | Known iteration count or index traversal |
| **`while`** | Entry-controlled (top) | `0` | Unknown count (EOF, convergence tolerance, digits) |
| **`do–while`** | Exit-controlled (bottom) | **`1`** | Interactive menus & input-validation prompts |

- **`break`:** Immediately terminates the *innermost* enclosing loop or `switch`.
- **`continue`:** Skips the rest of the current iteration and jumps to the loop's next check/update step.

```mermaid
flowchart LR
    I["Initialization"] --> C{"Condition True?"}
    C -- "Yes" --> B["Loop Body"] --> U["Update"] --> C
    C -- "No" --> E(["Exit Loop"])
```

---

## 2. Original C Examples — Digit Reversal & Fibonacci Sequence

```c
#include <stdio.h>

int main(void) {
    // Example A: Check Armstrong / Palindrome using while loop
    int n = 12321, orig = n, rev = 0;
    while (n > 0) {
        rev = rev * 10 + (n % 10);
        n /= 10;
    }
    printf("%d is %s\n", orig, (orig == rev) ? "a palindrome" : "not a palindrome");

    // Example B: First 8 Fibonacci numbers using for loop
    int f1 = 0, f2 = 1;
    for (int i = 0; i < 8; i++) {
        printf("%d ", f1);
        int next = f1 + f2;
        f1 = f2;
        f2 = next;
    }
    printf("\n");
    return 0;
}
```

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — `continue` Trap Inside a `while` Loop
If you write `while (i < 5) { if (i == 2) continue; printf("%d ", i); i++; }`, when `i` hits `2`, `continue` jumps straight back to `while (i < 5)` **skipping `i++`**, causing an **infinite loop**! Fix by placing `i++` *before* `continue` (or using a `for` loop whose update clause always runs!).

### Practice Questions (Exam-Style)
1. Write a C program using `while` to compute the **sum of digits** and detect **Armstrong numbers** (e.g., $153 = 1^3 + 5^3 + 3^3$).
2. Write a `do–while` loop that rejects any negative voltage input and repeats until the user enters a value in `[0, 240]`.
3. Evaluate the series $S = 1 + \frac{1}{2!} + \frac{1}{3!} + \cdots + \frac{1}{n!}$ in $O(n)$ time (reuse the previous term instead of recomputing factorial from scratch!).

---

## 4. Quick Revision Summary

- **Entry vs Exit:** `for` and `while` may execute `0` times; `do–while` *always* runs at least `1` time and **requires a trailing semicolon `;`**!
- **Off-by-one check:** Always trace `i = 0`, `i = 1`, and `i = n - 1` mentally before trusting loop bounds.
- **Common Exam Pitfalls:**
  - Accidental semicolon right after `for (int i = 0; i < n; i++);` — executes an empty body `n` times!
  - Testing `i == n` on floats (`x == 1.0`) instead of `fabs(x - 1.0) < eps`.

---

## 5. References & Further Reading

1. **cppreference (C Language)** — *Iteration Statements (`for`, `while`, `do`)*. Official URL: https://en.cppreference.com/w/c/language/while
2. **NPTEL / SWAYAM** — *Problem Solving Through Programming in C*. Official URL: https://nptel.ac.in/
