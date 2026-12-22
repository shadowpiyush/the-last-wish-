# Linear Data Structures: Stacks and Queues

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `DCS305` — Data Structures
> - **Unit:** Unit 1 — Linear Data Structures Stacks and Queues
> - **Topic:** LIFO/FIFO discipline, array and circular queues, deque, priority queues, expression conversion & evaluation
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Stacks and queues impose strict insertion and removal contracts on sequential storage so that algorithms can reason predictably about ordering. A **stack** follows **Last-In, First-Out (LIFO)** semantics: every `push` and `pop` touches a single endpoint called `top`. A **queue** follows **First-In, First-Out (FIFO)** semantics: arrivals join at `rear`, while departures leave from `front`.

In a naive linear array queue, repeated dequeues drift `front` rightward, leaving unusable slots at the start. A **circular queue** resolves this waste by wrapping both indices modulo capacity $C$. Two specialized generalizations appear frequently in exams: the **deque** (double-ended queue), which permits insertions and deletions at both ends, and the **priority queue**, where elements exit in key order rather than arrival order.

| Structure | Insert End | Remove End | Overflow Condition (Array, size $C$) | Typical Uses |
| :--- | :--- | :--- | :--- | :--- |
| Stack | `top` | `top` | `top == C - 1` | Function call frames, undo history, bracket matching |
| Linear Queue | `rear` | `front` | `rear == C - 1` | Print spooling, simple task buffering |
| Circular Queue | `rear` | `front` | `(rear + 1) % C == front` | Ring buffers, OS round-robin scheduling |
| Deque | Both ends | Both ends | `size == C` | Sliding-window extrema, palindrome checks |

```mermaid
flowchart LR
    subgraph Stack["Stack (LIFO)"]
        S1["Push / Pop at top"]
    end
    subgraph CQueue["Circular Queue (FIFO)"]
        Q0["index 0"] --> Q1["index 1"] --> Q2["index 2"] --> Q3["index 3"] --> Q0
    end
```

---

## 2. Standard Formulas, Algorithms & Code

For a circular queue of capacity $C$ tracking `front`, `rear`, and `count`:

$$\text{next}(i) = (i + 1) \bmod C, \qquad \text{isFull} \iff \text{count} = C, \qquad \text{isEmpty} \iff \text{count} = 0$$

All primary stack and circular-queue operations run in $O(1)$ time with $O(C)$ contiguous space. To convert an **infix** expression to **postfix** (Reverse Polish Notation), scan left to right: emit operands immediately; push `(`; on `)`, pop until `(`; on an operator, pop operators with higher or equal precedence (strictly higher for right-associative `^`) before pushing the current one.

```c
#include <stdio.h>
#define CAP 5

typedef struct {
    int data[CAP];
    int front, rear, count;
} CircularQueue;

void initQ(CircularQueue *q) { q->front = 0; q->rear = -1; q->count = 0; }

int enqueue(CircularQueue *q, int val) {
    if (q->count == CAP) return 0; // overflow
    q->rear = (q->rear + 1) % CAP;
    q->data[q->rear] = val;
    q->count++;
    return 1;
}

int dequeue(CircularQueue *q, int *out) {
    if (q->count == 0) return 0; // underflow
    *out = q->data[q->front];
    q->front = (q->front + 1) % CAP;
    q->count--;
    return 1;
}
```

---

## 3. Original Worked Examples & Practice Questions

### Solved Example 1: Infix to Postfix Conversion
**Problem:** Convert `A + (B * C - D) / E` to postfix using a stack.  
**Solution:**
1. `A` → output `A` (stack: empty)
2. `+` → push `+` (stack: `+`)
3. `(` → push `(` (stack: `+ (`)
4. `B` → output `A B`
5. `*` → push `*` (stack: `+ ( *`)
6. `C` → output `A B C`
7. `-` → pop `*` (higher precedence), push `-` (output `A B C *`, stack: `+ ( -`)
8. `D` → output `A B C * D`
9. `)` → pop `-` and discard `(` (output `A B C * D -`, stack: `+`)
10. `/` → push `/` (higher than `+`, stack: `+ /`)
11. `E` → output `A B C * D - E`
12. End → pop `/`, then `+`. **Result:** `A B C * D - E / +`.

### Solved Example 2: Evaluating Postfix
**Problem:** Evaluate `6 2 3 + - 3 8 2 / + *`.  
**Solution:** Push `6, 2, 3`. On `+`: pop `3, 2`, push `5`. On `-`: pop `5, 6`, push `1` (note operand order: `first_popped` is right operand). Push `3, 8, 2`. On `/`: `8 / 2 = 4`, push `4`. On `+`: `3 + 4 = 7`, push `7`. On `*`: `1 * 7 = 7`. **Result:** `7`.

### Practice Questions
1. Trace the contents of a capacity-4 circular queue after: `enq(10), enq(20), enq(30), deq(), enq(40), enq(50)`.
2. Design a stack supporting `getMin()` in $O(1)$ time and analyze its extra space.
3. Implement a FIFO queue using two stacks and prove its amortized cost per operation is $O(1)$.
4. Convert `K + L - M * N + (O ^ P) * W / U / V * T + Q` to postfix, treating `^` as right-associative.

---

## 4. Quick Revision Summary

- Stack = LIFO ($O(1)$ `push`, `pop`, `peek`); Queue = FIFO ($O(1)$ `enqueue`, `dequeue`).
- Circular indexing modulo $C$ eliminates false overflow in array-backed queues.
- Postfix evaluation requires popping the right operand **first** for non-commutative operators (`-`, `/`, `^`).
- **Common exam pitfalls:** Reversing operands during postfix `-` or `/`; forgetting that `^` is right-associative when converting infix to postfix; confusing `(rear + 1) % C == front` (full in sacrificed-slot design) with `rear == front` (empty).

---

## 5. References & Further Reading

- [Open Data Structures — Array-Based Lists, Stacks & Queues](https://opendatastructures.org)
- [MIT OpenCourseWare — Introduction to Algorithms](https://ocw.mit.edu)
- [NPTEL — Programming, Data Structures and Algorithms](https://nptel.ac.in)
