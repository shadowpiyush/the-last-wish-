# Computational Thinking, Algorithms, and Flowcharts

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `DCS101` — Programming for Problem Solving
> - **Unit:** Unit 1 — Introduction to Algorithms and Flowcharts
> - **Topic:** Computational Thinking
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

**Computational thinking** is the habit of breaking messy real-world tasks into crisp, unambiguous steps that either a human or a computer can execute reliably—*before* touching a single line of C or Python! It rests on **four core pillars**:

1. **Decomposition:** Split a big challenge (e.g., grading 500 students) into tiny subtasks (read marks → validate range → assign letter grade → compute average → print report).
2. **Pattern Recognition:** Spot repeated structure (every student uses the exact same grading rule!).
3. **Abstraction:** Hide irrelevant clutter (ignore font color or student seating row; keep only roll number and scores).
4. **Algorithm Design:** Express the exact step-by-step recipe so it **terminates** cleanly on every valid input.

### Five Essential Properties of a Valid Algorithm
- **Input:** Zero or more clearly specified inputs.
- **Output:** At least one verifiable result.
- **Definiteness:** Zero ambiguity—every step means exactly one thing.
- **Finiteness:** Must terminate after a finite number of steps (no accidental infinite loops!).
- **Effectiveness:** Each step is basic enough to execute in finite time with pencil and paper.

---

## 2. Flowchart Symbols & Pseudocode Walkthrough

```mermaid
flowchart TD
    S(["Start"]) --> I[/"Input integer N"/]
    I --> C{"N > 1?"}
    C -- "No" --> P1[/"Print: Not Prime"/]
    C -- "Yes" --> INIT["i = 2, isPrime = 1"]
    INIT --> L{"i * i <= N?"}
    L -- "No" --> OUT{"isPrime == 1?"}
    L -- "Yes" --> D{"N % i == 0?"}
    D -- "Yes" --> F["isPrime = 0"] --> OUT
    D -- "No" --> INC["i = i + 1"] --> L
    OUT -- "Yes" --> P2[/"Print: Prime"/]
    OUT -- "No" --> P1
    P1 --> E(["End"])
    P2 --> E
```

### Standard Flowchart Shapes
- **Oval (Terminal):** Start / Stop.
- **Parallelogram:** Input / Output.
- **Rectangle:** Processing / Assignment.
- **Diamond:** Decision / Branching (`True`/`False`).
- **Arrows:** Exact direction of control flow.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Pseudocode to Test Primality in $O(\sqrt{N})$
```text
ALGORITHM CheckPrime(N)
  INPUT:  Integer N
  OUTPUT: Prime / Not Prime
  IF N <= 1 THEN
      RETURN "Not Prime"
  END IF
  SET i = 2
  WHILE i * i <= N DO
      IF N MOD i == 0 THEN
          RETURN "Not Prime"
      END IF
      SET i = i + 1
  END WHILE
  RETURN "Prime"
END ALGORITHM
```
*Why stop at `i * i <= N`?* If `N = a * b` has a factor larger than $\sqrt{N}$, its paired factor *must* be smaller than or equal to $\sqrt{N}$! Testing `N = 97` takes at most 8 divisions instead of 95!

### Practice Questions (Exam-Style)
1. Write both an algorithm and a flowchart to compute the **Greatest Common Divisor (GCD)** of two positive integers using Euclid's algorithm.
2. Explain with an example why *pseudocode* is often preferred over *flowcharts* for large software projects.
3. Verify which of the 5 algorithm properties is violated by: *"Step 1: Keep adding 2 to `x` until `x` equals 1 (starting from `x = 0`)."*

---

## 4. Quick Revision Summary

- **Design first, code second:** Debugging logic on a flowchart takes 1 minute; chasing tangled syntax bugs takes 30!
- **Edge cases matter:** Always test `0`, `1`, negative numbers, and equal boundary values on paper first.
- **Common Exam Pitfalls:**
  - Forgetting a termination path inside loop flowcharts.
  - Using rectangles instead of parallelograms for `scanf`/`printf` steps.

---

## 5. References & Further Reading

1. **OpenStax (Rice University)** — *Introduction to Computer Science* (Ch. 1: Computational Thinking). Official URL: https://openstax.org/details/books/introduction-computer-science
2. **MIT OpenCourseWare** — *6.0001 Introduction to Computer Science and Programming*. Official URL: https://ocw.mit.edu/
3. **NPTEL / SWAYAM** — *Problem Solving Through Programming in C*. Official URL: https://nptel.ac.in/
