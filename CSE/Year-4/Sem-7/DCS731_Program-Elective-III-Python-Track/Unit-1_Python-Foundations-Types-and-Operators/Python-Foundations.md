# Python Programming — Foundations, Types, and Operators

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (`CSE`)
> - **Year / Semester:** Year 4, Semester 7
> - **Subject:** `DCS731` — Program Elective-III Python Track
> - **Unit:** Unit 1 — Python Foundations Types and Operators
> - **Topic:** Computational Thinking, Variables, Dynamic Typing & Operators in Python
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

**Python** trades low-level memory declarations for crisp, readable syntax—making it the dominant language for scientific computing, automation, data analysis, web APIs, and AI/ML. Variables are **dynamically typed labels** bound to objects in memory (you don't write `int x = 5;`, you write `x = 5`).

- **Core Built-in Types:** `int` (arbitrary precision!), `float` (64-bit IEEE-754), `bool` (`True`/`False`), `str` (immutable Unicode), `NoneType` (`None`).
- **Two Division Operators:** `/` always returns `float` (`7 / 2 == 3.5`), while `//` performs **floor division** (`7 // 2 == 3`, `-7 // 2 == -4`!).
- **Power Operator:** `**` (`2 ** 10 == 1024`), right-associative (`2 ** 3 ** 2 == 512`).
- **Indentation Defines Blocks:** Python uses consistent 4-space indentation instead of `{ }` braces!

---

## 2. Original Python Example

```python
def bmi_category(weight_kg: float, height_m: float) -> tuple[float, str]:
    bmi = weight_kg / (height_m ** 2)
    if bmi < 18.5:
        label = "Underweight"
    elif bmi < 25.0:
        label = "Normal"
    elif bmi < 30.0:
        label = "Overweight"
    else:
        label = "Obese"
    return round(bmi, 2), label

print(bmi_category(68.0, 1.74))  # (22.46, 'Normal')
```

---

## 3. Practice Questions (Exam-Style)
1. Predict the outputs of `7 / 2`, `7 // 2`, `-7 // 2`, and `2 ** 3 ** 2` in Python 3.
2. Contrast Python's **dynamic strong typing** with C's **static typing** (`"5" + 3` raises `TypeError` in Python!).
3. Write a Python script computing compound interest $A = P(1 + r/n)^{nt}$ using f-strings formatted to 2 decimal places.

---

## 4. Quick Revision Summary

- **No silent integer overflow:** Python `int` grows smoothly to thousands of digits!
- **Comparison Chaining Works!** Unlike C, `10 < x < 20` is *valid and idiomatic* in Python!
- **Common Exam Pitfalls:** Mixing tabs and spaces, or using `=` instead of `==` inside `if`.

---

## 5. References & Further Reading

1. **Python Software Foundation** — *Official Python 3 Tutorial*. Official URL: https://docs.python.org/3/tutorial/
2. **OpenStax (Rice University)** — *Introduction to Python Programming*. Official URL: https://openstax.org/details/books/introduction-python-programming
3. **Allen B. Downey (Green Tea Press)** — *Think Python (2nd Ed)*. Official URL: https://greenteapress.com/wp/think-python-2e/
