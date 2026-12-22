# Variables and Data Types

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `DCS101` — Programming for Problem Solving
> - **Unit:** Unit 1 — Introduction to Algorithms and Flowcharts
> - **Topic:** Variables & Data Types
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A **variable** is a named slot in RAM whose stored value can change during execution; its **data type** tells the compiler two crucial things: (1) *how many bytes* to reserve, and (2) *how to interpret the raw binary bit pattern* (as a signed integer, unsigned count, IEEE-754 decimal approximation, or ASCII character code).

```mermaid
flowchart TD
    DT["C Data Types"] --> P["Primary / Basic<br/>(char, int, float, double, void)"]
    DT --> D["Derived<br/>(Array, Pointer, Function)"]
    DT --> U["User-Defined<br/>(struct, union, enum, typedef)"]
```

### Standard Primitive Sizes & Ranges (Typical 64-bit LP64 / LLP64 Systems)

| Type | Format Specifier | Typical Size | Approximate Range |
|---|---|---|---|
| `char` | `%c` | 1 byte | $-128$ to $127$ (signed) or $0$ to $255$ (unsigned) |
| `int` | `%d` | 4 bytes | $-2.14\times 10^9$ to $+2.14\times 10^9$ |
| `unsigned int` | `%u` | 4 bytes | $0$ to $4.29\times 10^9$ |
| `long long` | `%lld` | 8 bytes | $\pm 9.22\times 10^{18}$ |
| `float` | `%f` | 4 bytes | ~6–7 decimal digits precision |
| `double` | `%lf` | 8 bytes | ~15–16 decimal digits precision |

- **Identifier Rules in C:** Letters, digits, and `_` only; must start with a letter or `_`; **case-sensitive** (`total` $\neq$ `Total`); cannot be a C keyword (`int`, `while`, `return`).
- **Constants:** Fixed values via `#define PI 3.14159` (preprocessor text macro, no type) or `const double PI = 3.14159;` (strongly typed read-only variable — preferred!).

---

## 2. Standard Type-Conversion & Sizeof Reference

```c
#include <stdio.h>

int main(void) {
    int count = 5;
    int total = 12;
    double exact_ratio = (double)total / count; // Explicit cast avoids integer truncation!

    printf("Integer division: %d\n", total / count);        // Prints 2
    printf("Floating ratio:   %.2f\n", exact_ratio);        // Prints 2.40
    printf("sizeof(int)=%zu, sizeof(double)=%zu\n", sizeof(int), sizeof(double));
    return 0;
}
```

- **Implicit Promotion (Usual Arithmetic Conversions):** In mixed expressions, narrower types promote cleanly (`char` → `int` → `long` → `float` → `double`) to avoid unnecessary data loss.
- **Explicit Type Casting:** `(target_type)expression` forces conversion *before* the operation executes.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Catching Silent Integer Overflow & Truncation
**Problem:** Predict what goes wrong when storing `100000 * 100000` in a 32-bit `int`, and fix it cleanly.

**Solution:**
- `100000 * 100000 = 10,000,000,000` exceeds `INT_MAX` ($\approx 2.147\times 10^9$), causing **undefined behavior** (signed integer overflow) *even if* the destination variable is `long long`!
- **Fix:** Cast at least one operand *before* multiplication:
  ```c
  long long area = 100000LL * 100000; // Evaluates cleanly in 64-bit arithmetic
  ```

### Practice Questions (Exam-Style)
1. Why should `double` generally replace `float` in scientific and engineering numerical programs?
2. Write a C program that swaps two integer variables (a) using a temporary variable and (b) without a temporary variable.
3. Explain the difference between `const int MAX = 100;` and `#define MAX 100` in C.

---

## 4. Quick Revision Summary

- **Division Trap:** `5 / 2` evaluates to **`2`**, *not* `2.5`! Always write `5.0 / 2` or `(double)a / b`.
- **Use `sizeof`:** Exact widths of `int` and `long` can vary across embedded microcontrollers vs 64-bit servers—never hardcode guesses!
- **Common Exam Pitfalls:**
  - Forgetting `&` inside `scanf("%d", &x)`.
  - Using `%f` for `double` in `scanf` (must use **`%lf`**!).

---

## 5. References & Further Reading

1. **GNU / GCC & ISO C Reference (cppreference)** — *C Types and Declarations*. Official URL: https://en.cppreference.com/w/c/language/type
2. **NPTEL / SWAYAM** — *Problem Solving Through Programming in C*. Official URL: https://nptel.ac.in/
3. **OpenStax (Rice University)** — *Introduction to Computer Science*. Official URL: https://openstax.org/details/books/introduction-computer-science
