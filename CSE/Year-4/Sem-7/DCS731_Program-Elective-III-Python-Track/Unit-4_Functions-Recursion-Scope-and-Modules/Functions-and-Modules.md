# Python Functions, Recursion, Scope, and Modules

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (`CSE`)
> - **Year / Semester:** Year 4, Semester 7
> - **Subject:** `DCS731` — Program Elective-III Python Track
> - **Unit:** Unit 4 — Functions Recursion Scope and Modules
> - **Topic:** Functions, Default/`*args`/`**kwargs` Parameters, Lambda & Higher-Order Functions, Recursion & Memoization, LEGB Scope, Modules & Packages
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Python functions are **first-class objects**—they can be passed as arguments, returned from other functions, stored in dictionaries, and cached transparently via decorators like `@lru_cache`!

- **Parameter Passing Modes:** Positional arguments, keyword arguments, defaults (`def greet(name="Student"):`), variable positional (`*args` → tuple), and variable keyword (`**kwargs` → dict).
- **LEGB Scope Resolution Order:** Python looks up any identifier strictly from inside out: **L**ocal → **E**nclosing → **G**lobal → **B**uilt-in.
- **Dangerous Mutable Default Trap:** Never write `def add_item(x, bucket=[]):` — default objects are created *once* at definition time and shared across every call! Always use `bucket=None` and create `[]` inside the body!
- **Modules & `if __name__ == "__main__":`:** Every `.py` file is a reusable module; guarding test/CLI code under `if __name__ == "__main__":` lets other scripts `import` your functions cleanly without re-running demo prints.

---

## 2. Original Python Example — Memoized Recursion & Higher-Order Sorting

```python
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n: int) -> int:
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)  # O(n) total time thanks to caching!

students = [("Aarav", 8.6), ("Meera", 9.4), ("Riya", 9.1)]
ranked = sorted(students, key=lambda s: s[1], reverse=True)
print("fib(40) =", fib(40))   # Instant: 102334155
print("Ranked:", ranked)
```

---

## 3. Practice Questions (Exam-Style)
1. Demonstrate the mutable default argument bug with a 5-line function and write its safe fix using `None`.
2. Trace LEGB lookup using a nested function with `nonlocal` vs `global`.
3. Write a recursive **merge sort** or **fast exponentiation** (`power(a, b)` in $O(\log b)$ steps) in Python.

---

## 4. Quick Revision Summary

- **Order of parameters:** `(pos, default=..., *args, kwonly=..., **kwargs)`.
- **Use `lambda` sparingly:** Best for short inline sort keys; use `def` for multi-step logic.
- **Common Exam Pitfalls:** Expecting `import module` to skip top-level prints without `if __name__ == "__main__":`.

---

## 5. References & Further Reading

1. **Python Software Foundation** — *Defining Functions & Modules*. Official URL: https://docs.python.org/3/tutorial/modules.html
2. **OpenStax** — *Introduction to Python Programming*. Official URL: https://openstax.org/details/books/introduction-python-programming
