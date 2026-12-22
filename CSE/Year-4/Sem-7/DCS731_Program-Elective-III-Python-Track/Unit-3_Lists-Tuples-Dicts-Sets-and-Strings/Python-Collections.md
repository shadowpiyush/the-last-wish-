# Python Strings, Lists, Tuples, Sets, and Dictionaries

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (`CSE`)
> - **Year / Semester:** Year 4, Semester 7
> - **Subject:** `DCS731` — Program Elective-III Python Track
> - **Unit:** Unit 3 — Lists Tuples Dicts Sets and Strings
> - **Topic:** Strings, Slicing, Lists, Tuples, Sets, Dictionaries, Mutability & Shallow vs Deep Copy
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Choosing the right Python collection makes algorithms both shorter and orders of magnitude faster!

| Structure | Syntax | Ordered? | Mutable? | Duplicates? | Typical Lookup |
|---|---|---|---|---|---|
| **`str`** | `"hello"` | Yes | **No** | Yes | $O(n)$ search |
| **`list`** | `[1, 2, 3]` | Yes | **Yes** | Yes | $O(n)$ scan, $O(1)$ index |
| **`tuple`** | `(1, 2)` | Yes | **No** | Yes | $O(1)$ index, hashable |
| **`set`** | `{1, 2, 3}` | No | **Yes** | **No** | **$O(1)$** average! |
| **`dict`** | `{"a": 1}` | Insertion | **Yes** | Unique keys | **$O(1)$** average! |

- **Slicing Syntax `seq[start:stop:step]`:** Negative indices count from the end (`seq[-1]` = last element; `seq[::-1]` = reversed copy!).
- **Aliasing vs Copying:** Writing `b = a` on a list does **not** copy it—both names point to the *exact same* list object! Use `a.copy()` for shallow copy or `copy.deepcopy(a)` for nested lists.

---

## 2. Original Python Example — Word Frequency & Matrix Transpose

```python
from collections import Counter

sentence = "python makes data analysis fast and python makes prototyping clean"
freq = Counter(sentence.lower().split())
print("Top 2 words:", freq.most_common(2))

# Clean 2D matrix transpose using zip unpacking
matrix = [[1, 2, 3], [4, 5, 6]]
transpose = [list(row) for row in zip(*matrix)]
print("Transpose:", transpose)  # [[1, 4], [2, 5], [3, 6]]
```

---

## 3. Practice Questions (Exam-Style)
1. Why can a `tuple` be used as a dictionary key while a `list` raises `TypeError: unhashable type`?
2. Write a Python function using a `dict` to count character frequencies in a string and detect anagrams in $O(n)$ time.
3. Demonstrate with code why `grid = [[0]*3]*3; grid[0][1] = 9` corrupts *every* row—and show the safe list-comprehension fix `[[0]*3 for _ in range(3)]`.

---

## 4. Quick Revision Summary

- **Empty set trap:** `{}` creates an empty **`dict`**, NOT a set—always write **`set()`**!
- **Membership speed:** `x in my_set` is **$O(1)$**, whereas `x in my_list` is $O(n)$.
- **Common Exam Pitfalls:** Expecting `list.sort()` to return a new list (it sorts *in place* and returns `None`; use `sorted(lst)` for a new list!).

---

## 5. References & Further Reading

1. **Python Software Foundation** — *Data Structures Tutorial*. Official URL: https://docs.python.org/3/tutorial/datastructures.html
2. **Allen B. Downey** — *Think Python (2nd Ed)*. Official URL: https://greenteapress.com/wp/think-python-2e/
