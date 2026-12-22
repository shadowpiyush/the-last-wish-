# Operators and Expressions

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `DCS101` — Programming for Problem Solving
> - **Unit:** Unit 1 — Introduction to Algorithms and Flowcharts
> - **Topic:** Operators & Expressions
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

An **operator** instructs the CPU to transform one or more values (**operands**), while an **expression** combines variables, constants, and operators to yield a value. When several operators share one line, **precedence** decides *who goes first*, and **associativity** breaks ties among equal-precedence operators.

### Operator Categories in C (High → Low Precedence)

| Priority Group | Operators | Associativity | Purpose |
|---|---|---|---|
| **Postfix / Unary** | `++ -- ! ~ (type) & * sizeof` | Right-to-Left (unary) | Increment, cast, address, size |
| **Multiplicative** | `*  /  %` | Left-to-Right | Product, quotient, remainder |
| **Additive** | `+  -` | Left-to-Right | Sum, difference |
| **Shift** | `<<  >>` | Left-to-Right | Bitwise multiply/divide by $2^k$ |
| **Relational** | `<  <=  >  >=  ==  !=` | Left-to-Right | Produce `1` (true) or `0` (false) |
| **Bitwise** | `&`, `^`, `\|` | Left-to-Right | Bit-level mask, XOR, set |
| **Logical** | `&&`, `\|\|` | Left-to-Right | Short-circuit boolean logic |
| **Conditional** | `cond ? a : b` | Right-to-Left | Compact inline branch |
| **Assignment** | `=  +=  -=  *=  /=` | Right-to-Left | Store value back into lvalue |

- **Short-Circuit Evaluation:** In `a && b`, if `a` is `0` (false), `b` is **never evaluated**—crucial for safe guards like `if (den != 0 && num / den > 2)`.
- **Bitwise vs Logical:** `&` works bit-by-bit (`5 & 3 == 1`); `&&` tests truthiness (`5 && 3 == 1`, whereas `4 && 2 == 1` even though `4 & 2 == 0`!).

---

## 2. Prefix vs Postfix Increment Demonstration

```c
#include <stdio.h>

int main(void) {
    int x = 5, y = 5;
    int a = ++x; // Pre-increment: x becomes 6 FIRST, then a gets 6
    int b = y++; // Post-increment: b gets OLD value 5 FIRST, then y becomes 6

    printf("a=%d x=%d | b=%d y=%d\n", a, x, b, y); // a=6 x=6 | b=5 y=6
    printf("Bitwise 6 & 3 = %d, 6 | 3 = %d, 6 ^ 3 = %d\n", 6 & 3, 6 | 3, 6 ^ 3);
    return 0;
}
```

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Tracing Expression Precedence
**Problem:** Trace `int r = 10 + 20 / 4 * 3 - 7 % 4;`

**Solution:**
1. Multiplicative left-to-right: `20 / 4 = 5`; `5 * 3 = 15`; `7 % 4 = 3`.
2. Additive left-to-right: `10 + 15 - 3 = 22`.

### Worked Example 2 — Safe Leap-Year Boolean Expression
```c
int is_leap = (year % 400 == 0) || (year % 4 == 0 && year % 100 != 0);
```

### Practice Questions (Exam-Style)
1. Predict the output of `(5 > 3 > 1)` in C and explain why it does **not** mean mathematical $5 > 3 > 1$! *(Hint: `(5 > 3)` yields `1`, then `1 > 1` yields `0`!)*
2. Check whether a positive integer `n` is a power of two using a single bitwise expression (`n > 0 && (n & (n - 1)) == 0`).
3. Contrast `=` (assignment) with `==` (equality) and explain how accidental `if (x = 0)` silently introduces bugs.

---

## 4. Quick Revision Summary

- **Modulo `%`:** Works *only* on integer types—never on `float` or `double` (use `fmod` from `<math.h>`).
- **Avoid UB:** Never modify the same variable twice inside one expression (e.g., `x = x++ + ++x` is **undefined behavior**!).
- **Common Exam Pitfalls:**
  - Writing `10 < x < 20` instead of `x > 10 && x < 20`.
  - Confusing bitwise `|` with logical `||`.

---

## 5. References & Further Reading

1. **cppreference (C Language)** — *Operator Precedence & Expressions*. Official URL: https://en.cppreference.com/w/c/language/operator_precedence
2. **NPTEL / SWAYAM** — *Problem Solving Through Programming in C*. Official URL: https://nptel.ac.in/
