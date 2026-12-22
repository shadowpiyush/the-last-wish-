# Linked Lists and Memory Management

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `DCS305` — Data Structures
> - **Unit:** Unit 2 — Linked Lists and Memory Management
> - **Topic:** Singly, doubly, circular linked lists, pointer manipulation, dynamic allocation, cycle detection, free lists
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A **linked list** replaces contiguous array layout with discrete heap-allocated nodes linked by pointers. Each node holds payload data and one or more addresses pointing to adjacent nodes. Because nodes need not sit next to one another in memory, insertions and deletions at known positions avoid element shifting—at the cost of losing $O(1)$ random indexing and incurring extra pointer overhead per node.

Three primary variants cover most exam problems:
- **Singly linked list (SLL):** One `next` pointer per node; supports forward traversal only.
- **Doubly linked list (DLL):** Both `prev` and `next` pointers; enables $O(1)$ deletion given a node pointer and bidirectional traversal.
- **Circular linked list (CLL):** Tail node points back to `head`, eliminating `NULL` checks during cyclic iteration (e.g., token-ring scheduling).

In systems programming, linked structures also power **dynamic memory management**: the heap allocator tracks unallocated blocks via a **free list**, splitting chunks on `malloc` and coalescing adjacent free blocks on `free` to reduce external fragmentation.

| Operation | Array (Static) | Singly Linked List | Doubly Linked List |
| :--- | :--- | :--- | :--- |
| Access $k$-th item | $O(1)$ | $O(n)$ | $O(n)$ |
| Insert at head | $O(n)$ | $O(1)$ | $O(1)$ |
| Delete given node pointer | $O(n)$ | $O(n)$ (need pred.) | $O(1)$ |
| Extra space per element | 0 pointers | 1 pointer | 2 pointers |

```mermaid
flowchart LR
    H["head"] --> N1["data | next"] --> N2["data | next"] --> N3["data | NULL"]
```

---

## 2. Standard Formulas, Algorithms & Code

Space efficiency of a linked list storing payload size $b$ bytes and $p$ pointers of $w$ bytes each is:

$$\eta = \frac{b}{b + p \cdot w}$$

**Floyd's Cycle Detection (Tortoise and Hare)** detects loops in $O(n)$ time and $O(1)$ auxiliary space using pointers moving 1 step (`slow`) and 2 steps (`fast`). If a cycle of length $L$ exists after prefix $\mu$, the pointers meet inside the cycle. Resetting one pointer to `head` and advancing both by 1 locates the cycle entry in exactly $\mu$ steps.

```c
#include <stdlib.h>

typedef struct Node {
    int val;
    struct Node *next;
} Node;

Node *reverse_list(Node *head) {
    Node *prev = NULL, *curr = head;
    while (curr != NULL) {
        Node *nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }
    return prev;
}

int has_cycle(Node *head) {
    Node *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return 1;
    }
    return 0;
}
```

---

## 3. Original Worked Examples & Practice Questions

### Solved Example 1: Memory Overhead Calculation
**Problem:** On a 64-bit machine ($w = 8$ bytes), compare payload efficiency of an `int` (4-byte) singly vs. doubly linked list.  
**Solution:** For SLL ($p = 1$): $\eta = \frac{4}{4 + 8} = \frac{1}{3} \approx 33.3\%$. For DLL ($p = 2$): $\eta = \frac{4}{4 + 16} = 20\%$. (Ignoring struct padding; with 8-byte alignment, an SLL node actually takes 16 bytes, dropping efficiency to $25\%$.)

### Solved Example 2: Tracing In-Place Reversal
**Problem:** Trace `reverse_list` on `1 -> 2 -> 3 -> NULL`.  
**Solution:** Initially `prev=NULL, curr=1`.
- Iter 1: `nxt=2`, `1->NULL`, `prev=1`, `curr=2`.
- Iter 2: `nxt=3`, `2->1`, `prev=2`, `curr=3`.
- Iter 3: `nxt=NULL`, `3->2`, `prev=3`, `curr=NULL`.
Loop ends; returns `prev = 3`, yielding `3 -> 2 -> 1 -> NULL`.

### Practice Questions
1. Write a C function to delete the first node matching key `k` from a doubly linked list, handling head and tail updates.
2. Given two sorted singly linked lists of lengths $m$ and $n$, merge them in-place in $O(m + n)$ time and $O(1)$ extra space.
3. Explain the difference between internal and external fragmentation and compare first-fit, best-fit, and worst-fit allocation strategies.
4. Derive why resetting `slow` to `head` after collision in Floyd's algorithm always meets `fast` at the cycle entry node.

---

## 4. Quick Revision Summary

- Always save `curr->next` before rewiring `curr->next` during insertion, deletion, or reversal.
- Using a **dummy sentinel head** simplifies edge cases when the head node itself may change.
- Free lists rely on coalescing and splitting to limit fragmentation; memory leaks occur when nodes lose all references without `free()`.
- **Common exam pitfalls:** Dereferencing `fast->next->next` without guarding `fast && fast->next`; leaving dangling pointers after `free(temp)`; forgetting to update `tail` in circular or doubly linked lists.

---

## 5. References & Further Reading

- [Open Data Structures — Linked Lists](https://opendatastructures.org)
- [MIT OpenCourseWare — Practical Programming in C](https://ocw.mit.edu)
- [NPTEL — Data Structures and Algorithms](https://nptel.ac.in)
