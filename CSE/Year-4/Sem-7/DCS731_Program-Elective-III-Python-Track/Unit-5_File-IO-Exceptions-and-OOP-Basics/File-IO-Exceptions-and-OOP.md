# Python File I/O, Exceptions, and Object-Oriented Basics

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (`CSE`)
> - **Year / Semester:** Year 4, Semester 7
> - **Subject:** `DCS731` — Program Elective-III Python Track
> - **Unit:** Unit 5 — File IO Exceptions and OOP Basics
> - **Topic:** Context Managers (`with open`), CSV/JSON Handling, Exception Handling (`try/except/else/finally`), Memory References & Garbage Collection, OOP Basics (`class`, `__init__`, Inheritance)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Unlike C (where developers manually call `malloc`/`free` and `fclose`), Python automates memory reclamation via **reference counting + cyclic garbage collection** and guarantees deterministic file/socket cleanup via **`with` context managers**!

```mermaid
flowchart LR
    W["with open(path, encoding='utf-8') as f:"] --> R["Read / Write Safely<br/>(Text / CSV / JSON)"]
    R --> E{"Exception Raised?"}
    E -- "Yes" --> H["Caught by except block"]
    E -- "No" --> OK["Optional else block"]
    H & OK --> CL["Guaranteed Auto-Close<br/>(__exit__ + finally)"]
```

- **Structured Exception Handling:** Catch **specific** exceptions (`ValueError`, `FileNotFoundError`, `ZeroDivisionError`)—never swallow bugs with bare `except:`!
- **Structured Formats:** Built-in `csv` and `json` modules serialize engineering logs, configs, and API payloads safely without fragile manual string splitting.
- **OOP Essentials:** Classes bundle state (`self.attr`) and behavior (methods). Inheritance enables reuse while polymorphism lets uniform code operate on subclasses cleanly.

---

## 2. Original Python Example — Safe JSON Persistence & Class Model

```python
import json
from pathlib import Path

class CourseRecord:
    def __init__(self, code: str, credits: float, grade_point: float):
        self.code = code
        self.credits = credits
        self.grade_point = grade_point

    def to_dict(self) -> dict:
        return {"code": self.code, "credits": self.credits, "gp": self.grade_point}

def compute_sgpa(records: list[CourseRecord]) -> float:
    total_credits = sum(r.credits for r in records)
    if total_credits == 0:
        raise ValueError("Total credits cannot be zero.")
    return round(sum(r.credits * r.grade_point for r in records) / total_credits, 2)

courses = [CourseRecord("DMA101", 4, 9), CourseRecord("DCS101", 4, 10)]
Path("term.json").write_text(json.dumps([c.to_dict() for c in courses], indent=2), encoding="utf-8")
print("SGPA:", compute_sgpa(courses))  # 9.5
```

---

## 3. Practice Questions (Exam-Style)
1. Write a Python function that reads a CSV of student marks, skips malformed rows safely with `try/except ValueError`, and prints branch-wise averages.
2. Trace execution order of `try → except → else → finally` for both a normal run and a raised `ZeroDivisionError`.
3. Explain how Python's `with open(...)` context manager prevents file-descriptor leaks even when an unhandled error occurs mid-write.

---

## 4. Quick Revision Summary

- **Always pass `encoding="utf-8"`** when opening text files so scripts behave identically across Windows, macOS, and Linux.
- **Never use bare `except:`** — catch the exact exception class you know how to recover from!
- **Common Exam Pitfalls:**
  - Forgetting `self` as the first parameter of instance methods.
  - Using `"w"` mode instead of `"a"` when appending log entries to an existing file.

---

## 5. References & Further Reading

1. **Python Software Foundation** — *Input and Output & Errors and Exceptions*. Official URL: https://docs.python.org/3/tutorial/inputoutput.html
2. **Jake VanderPlas** — *Python Data Science Handbook* (Open Access). Official URL: https://jakevdp.github.io/PythonDataScienceHandbook/
