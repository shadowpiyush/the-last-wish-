# Python Control Flow and Loops

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (`CSE`)
> - **Year / Semester:** Year 4, Semester 7
> - **Subject:** `DCS731` — Program Elective-III Python Track
> - **Unit:** Unit 2 — Control Flow and Loops
> - **Topic:** `if/elif/else`, `match/case`, `for` & `while` Loops, `range()`, `enumerate()`, `zip()`, Loop `else`, Comprehensions
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Python emphasizes **iterating directly over values** (`for item in sequence:`) rather than juggling manual index counters (`i = 0; i < n; i++`). Clean helper functions—`range()`, `enumerate()`, and `zip()`—eliminate off-by-one bugs almost entirely!

- **`range(start, stop, step)`:** Generates integers from `start` up to **`stop - 1`** lazily (zero wasted RAM!).
- **`enumerate(seq, start=1)`:** Yields `(index, value)` pairs cleanly.
- **`zip(a, b)`:** Walks two or more sequences in lockstep.
- **Loop `else` Clause:** Runs *only* if the loop finished normally without hitting **`break`**—super elegant for search loops!
- **List Comprehensions:** Concise, fast way to transform/filter sequences (`[x*x for x in range(10) if x % 2 == 0]`).

---

## 2. Original Python Examples

```python
# 1. Prime search using loop-else
def find_primes(limit: int) -> list[int]:
    primes = []
    for n in range(2, limit + 1):
        for d in range(2, int(n ** 0.5) + 1):
            if n % d == 0:
                break
        else:  # Runs ONLY if no divisor broke the loop!
            primes.append(n)
    return primes

# 2. Comprehensions & enumerate
names = ["Aarav", "Meera", "Kabir"]
marks = [88, 94, 79]
top = [(i, name, m) for i, (name, m) in enumerate(zip(names, marks), 1) if m >= 85]
print("Primes <= 30:", find_primes(30))
print("Top scorers:", top)
```

---

## 3. Practice Questions (Exam-Style)
1. Write a Python program using `match/case` (Python 3.10+) to handle a 4-operation CLI calculator.
2. Convert a nested loop generating all `(i, j)` pairs where `i != j` from `range(1, 5)` into a single list comprehension.
3. Explain the difference between **`break`**, **`continue`**, and **`pass`**, and when a `while ... else` block executes.

---

## 4. Quick Revision Summary

- **Stop value is exclusive:** `range(1, 5)` gives `[1, 2, 3, 4]`, never `5`!
- **`is` vs `==`:** Use `==` for value equality; reserve `is` strictly for `None` (`if x is None:`).
- **Common Exam Pitfalls:** Modifying a list while iterating straight over it (iterate over a copy `list(items)` or build a filtered comprehension instead!).

---

## 5. References & Further Reading

1. **Python Software Foundation** — *More Control Flow Tools*. Official URL: https://docs.python.org/3/tutorial/controlflow.html
2. **OpenStax** — *Introduction to Python Programming*. Official URL: https://openstax.org/details/books/introduction-python-programming
