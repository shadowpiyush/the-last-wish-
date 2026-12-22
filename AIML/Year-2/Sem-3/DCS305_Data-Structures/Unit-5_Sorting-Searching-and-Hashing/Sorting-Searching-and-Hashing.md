# Sorting, Searching, and Hashing

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `DCS305` — Data Structures
> - **Unit:** Unit 5 — Sorting Searching and Hashing
> - **Topic:** Binary search, comparison sorts (Merge, Quick, Heap), linear sorts, hash functions, collision resolution
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Efficient retrieval rests on either **order** (sorted arrays supporting binary search in $O(\log n)$) or **address calculation** (hash tables achieving expected $O(1)$ lookup). Comparison-based sorting algorithms cannot beat $\Omega(n \log n)$ comparisons in the worst case because a decision tree covering $n!$ permutations has height $\lceil \log_2(n!) \rceil$.

**Merge Sort** divides arrays in half and merges stably in guaranteed $O(n \log n)$ time using $O(n)$ auxiliary memory. **Quick Sort** partitions in-place around a pivot—very fast in practice due to cache locality, though naive pivots risk $O(n^2)$ worst-case behavior. **Heap Sort** guarantees $O(n \log n)$ in $O(1)$ extra space but is unstable. Non-comparison sorts (**Counting**, **Radix**) break the $n \log n$ barrier when keys come from a bounded domain.

**Hashing** maps a key $k$ to slot $h(k) \in \{0, \dots, m-1\}$. Because $m$ is smaller than the key universe, **collisions** ($h(k_1) = h(k_2)$) are inevitable and handled via **separate chaining** (linked lists per bucket) or **open addressing** (linear probing, quadratic probing, double hashing).

| Algorithm | Best | Average | Worst | Extra Space | Stable? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Insertion Sort | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Yes |
| Merge Sort | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ | $O(n)$ | Yes |
| Quick Sort | $O(n \log n)$ | $O(n \log n)$ | $O(n^2)$ | $O(\log n)$ | No |
| Heap Sort | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ | $O(1)$ | No |
| Counting Sort | $O(n+k)$ | $O(n+k)$ | $O(n+k)$ | $O(n+k)$ | Yes |

```mermaid
flowchart LR
    K["Key k"] --> H["Hash h(k) mod m"]
    H --> C{"Slot occupied?"}
    C -- "No" --> S["Store at slot"]
    C -- "Yes" --> R["Chaining or Probing"]
```

---

## 2. Standard Formulas, Algorithms & Code

With load factor $\alpha = n / m$ (items divided by table size), expected probes under uniform hashing are:

$$\text{Chaining (miss)}: O(1 + \alpha), \qquad \text{Linear Probing (miss)} \approx \frac{1}{2}\left(1 + \frac{1}{(1-\alpha)^2}\right)$$

Double hashing removes primary and secondary clustering via $h(k, i) = (h_1(k) + i \cdot h_2(k)) \bmod m$, requiring $\gcd(h_2(k), m) = 1$ (commonly achieved by picking prime $m$).

```python
def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    out, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:  # <= preserves stability
            out.append(left[i]); i += 1
        else:
            out.append(right[j]); j += 1
    return out + left[i:] + right[j:]
```

---

## 3. Original Worked Examples & Practice Questions

### Solved Example 1: Linear Probing Insertion
**Problem:** Insert keys `18, 25, 32, 11` into a hash table of size $m = 7$ using $h(k) = k \bmod 7$ and linear probing.  
**Solution:**
- `18 % 7 = 4` → place at slot `4`.
- `25 % 7 = 4` → collision at `4`, probe `5` (empty) → place at `5`.
- `32 % 7 = 4` → collision at `4, 5`, probe `6` (empty) → place at `6`.
- `11 % 7 = 4` → collision at `4, 5, 6`, wrap to `0` (empty) → place at `0`.
Load factor $\alpha = 4/7 \approx 0.57$.

### Solved Example 2: Quick Sort Recurrence
**Problem:** Solve the average/balanced Quick Sort recurrence $T(n) = 2T(n/2) + \Theta(n)$ vs. skewed $T(n) = T(n-1) + \Theta(n)$.  
**Solution:** By the Master Theorem ($a=2, b=2, f(n)=n^{\log_2 2}$), balanced partitioning gives $\Theta(n \log n)$. Skewed partitioning expands to $\sum_{i=1}^n i = \Theta(n^2)$.

### Practice Questions
1. Re-solve Solved Example 1 using quadratic probing $h(k, i) = (h(k) + i^2) \bmod 7$.
2. Explain why deleting a key in open addressing requires a **tombstone** marker instead of simply clearing the slot.
3. Trace iterative binary search for target `23` in `[4, 9, 15, 23, 31, 42, 58]`, recording `low`, `mid`, `high`.
4. Why is Counting Sort stable only when placing elements into the output array by scanning the input **right to left**?

---

## 4. Quick Revision Summary

- Merge Sort guarantees $O(n \log n)$ and stability; Quick Sort offers fast average in-place performance; Heap Sort guarantees $O(n \log n)$ and $O(1)$ space.
- Lower bound for comparison sorting is $\Omega(n \log n)$; linear-time sorts exploit integer/bounded key structure.
- Load factor $\alpha$ should stay bounded ($\alpha < 0.7$ for open addressing) via table doubling/rehashing.
- **Common exam pitfalls:** Using `<` instead of `<=` during merge (breaks stability); computing `mid = (low + high) / 2` in languages prone to integer overflow (prefer `low + (high - low) / 2`); forgetting tombstones on open-address deletion.

---

## 5. References & Further Reading

- [Open Data Structures — Hashing & Sorting Algorithms](https://opendatastructures.org)
- [MIT OpenCourseWare — Introduction to Algorithms (Sorting & Hashing)](https://ocw.mit.edu)
- [NPTEL — Programming, Data Structures and Algorithms](https://nptel.ac.in)
