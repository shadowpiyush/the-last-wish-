# If–Else Conditionals and Switch Selection

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `DCS101` — Programming for Problem Solving
> - **Unit:** Unit 2 — Control Flow and Conditional Statements
> - **Topic:** If–Else Conditionals
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Without branching, a program executes instructions in one rigid straight line. **Conditional statements** let code inspect runtime data and choose distinct execution paths—validating inputs, handling error codes, classifying grades, and routing menu commands.

```mermaid
flowchart TD
    M[/"Input marks (0–100)"/] --> V{"marks < 0 || marks > 100?"}
    V -- "Yes" --> ERR["Print: Invalid Marks"]
    V -- "No" --> G1{"marks >= 90?"}
    G1 -- "Yes" --> A["Grade: A+"]
    G1 -- "No" --> G2{"marks >= 75?"}
    G2 -- "Yes" --> B["Grade: A"]
    G2 -- "No" --> G3{"marks >= 40?"}
    G3 -- "Yes" --> C["Grade: Pass"]
    G3 -- "No" --> F["Grade: Fail"]
```

- **Simple `if` / `if–else`:** Binary fork on any non-zero (true) or zero (false) condition.
- **`if – else if – else` Ladder:** Mutually exclusive range checks evaluated top-to-bottom; the *first* matching branch wins and the rest are skipped.
- **Nested `if`:** Condition inside another branch—always wrap inner `if` in `{ }` braces to prevent the notorious **dangling-`else`** bug (an `else` always attaches to the *nearest* unmatched `if`!).
- **`switch–case` Statement:** Fast jump-table selection for discrete integer/character constants. Always end each case with `break;` unless intentional **fall-through** is desired.

---

## 2. Clean C Implementation — Quadratic Root Classifier (Original)

```c
#include <stdio.h>
#include <math.h>

int main(void) {
    double a, b, c;
    printf("Enter coefficients a, b, c: ");
    if (scanf("%lf %lf %lf", &a, &b, &c) != 3) return 1;

    if (fabs(a) < 1e-12) {
        printf("Not a quadratic equation (linear case).\n");
    } else {
        double D = b * b - 4.0 * a * c;
        if (D > 0.0) {
            printf("Two distinct real roots: %.3f, %.3f\n",
                   (-b + sqrt(D)) / (2.0 * a), (-b - sqrt(D)) / (2.0 * a));
        } else if (fabs(D) < 1e-12) {
            printf("One repeated real root: %.3f\n", -b / (2.0 * a));
        } else {
            double re = -b / (2.0 * a), im = sqrt(-D) / (2.0 * a);
            printf("Complex roots: %.3f +/- %.3fi\n", re, im);
        }
    }
    return 0;
}
```

---

## 3. Practice Questions (Exam-Style)
1. Write a menu-driven calculator using `switch` supporting `+`, `-`, `*`, `/`, with safe division-by-zero checking.
2. Explain the **dangling-`else` problem** using a 6-line C snippet and fix it using braces.
3. Convert a 3-number maximum `if–else` block into a single nested ternary expression `(?:)`.

---

## 4. Quick Revision Summary

- **Always brace `{ }` blocks**—even single-line `if` statements—to prevent silent maintenance bugs.
- **Floating-point equality:** Prefer `fabs(x - y) < 1e-9` instead of exact `x == y`.
- **Common Exam Pitfalls:**
  - Missing `break;` in `switch` cases (causes accidental fall-through execution!).
  - Using variables or ranges inside `case` labels (C `case` labels must be compile-time integer constants!).

---

## 5. References & Further Reading

1. **cppreference (C Language)** — *Selection Statements (`if`, `switch`)*. Official URL: https://en.cppreference.com/w/c/language/if
2. **NPTEL / SWAYAM** — *Problem Solving Through Programming in C*. Official URL: https://nptel.ac.in/
