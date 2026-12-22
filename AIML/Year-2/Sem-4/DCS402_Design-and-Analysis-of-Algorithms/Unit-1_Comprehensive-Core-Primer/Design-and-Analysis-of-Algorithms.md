# Design and Analysis of Algorithms (`DCS402`)

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `DCS402` — Design and Analysis of Algorithms
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Asymptotics, Master Theorem, Greedy, DP, Backtracking, and NP-Completeness
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown

Algorithm analysis evaluates resource growth—time and auxiliary space—as input size $n \to \infty$, independent of CPU clock speed. **Big-O** ($O$) upper-bounds asymptotic growth, **Big-Omega** ($\Omega$) lower-bounds it, and **Big-Theta** ($\Theta$) gives a tight bound.

Problem-solving paradigms match problem structure: **Divide & Conquer** splits inputs into independent subproblems (Merge Sort, Quick Sort); **Greedy** commits locally optimal choices when the greedy-choice property holds (Kruskal, Huffman, Dijkstra with non-negative weights); **Dynamic Programming (DP)** caches overlapping subproblems (0/1 Knapsack, LCS, Floyd–Warshall); **Backtracking / Branch-and-Bound** explores constraint trees while pruning infeasible branches (N-Queens, TSP).

```mermaid
flowchart TD
    P["Problem Structure"] --> Ind["Independent Subproblems -> Divide & Conquer"]
    P --> Opt["Optimal Substructure"]
    Opt --> GC["Greedy-Choice Property -> Greedy"]
    Opt --> Ov["Overlapping Subproblems -> Dynamic Programming"]
    P --> Cons["Constraint Search -> Backtracking / Branch-and-Bound"]
    P --> Hard["Intractable -> NP-Complete? -> Approximation / Heuristics"]
```

| Complexity Class | Formal Meaning | Classic Example |
| :--- | :--- | :--- |
| `P` | Decided in polynomial time deterministically | Sorting, MST, shortest path |
| `NP` | Certificates verified in polynomial time | 3-SAT, Clique, Hamiltonian Cycle |
| `NP-Hard` | At least as hard as every problem in `NP` | Halting Problem, TSP (opt) |
| `NP-Complete` | Both in `NP` and `NP-Hard` | 3-SAT, Vertex Cover, Subset Sum |

## 2. Standard Formulas, Algorithms & Code

The **Master Theorem** solves $T(n) = aT(n/b) + f(n)$ for $a \ge 1, b > 1$ by comparing $f(n)$ with $n^{\log_b a}$:

$$T(n) = \begin{cases} \Theta(n^{\log_b a}) & \text{if } f(n) = O(n^{\log_b a - \varepsilon}) \\ \Theta(n^{\log_b a} \log n) & \text{if } f(n) = \Theta(n^{\log_b a}) \\ \Theta(f(n)) & \text{if } f(n) = \Omega(n^{\log_b a + \varepsilon}) \text{ (regularity holds)} \end{cases}$$

**0/1 Knapsack** DP recurrence for item $i$ with weight $w_i$ and value $v_i$ under capacity $W$:

$$dp[i][c] = \max\bigl(dp[i-1][c],\; v_i + dp[i-1][c - w_i]\bigr) \quad (c \ge w_i)$$

```python
# Space-optimized 0/1 Knapsack in O(nW) time and O(W) space
def knapsack_01(weights, values, capacity):
    dp = [0] * (capacity + 1)
    for w, v in zip(weights, values):
        for c in range(capacity, w - 1, -1):  # reverse prevents item reuse
            dp[c] = max(dp[c], dp[c - w] + v)
    return dp[capacity]
```

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: Master Theorem Application
**Problem:** Solve (a) $T(n) = 4T(n/2) + n^2$ and (b) $T(n) = 2T(n/2) + n^2$.

**Solution:**
- (a) $n^{\log_2 4} = n^2 = f(n)$ $\Rightarrow$ **Case 2:** $T(n) = \Theta(n^2 \log n)$.
- (b) $n^{\log_2 2} = n$, while $f(n) = n^2 = \Omega(n^{1+1})$ and $2(n/2)^2 = n^2/2 \le cn^2$ for $c = 1/2$ $\Rightarrow$ **Case 3:** $T(n) = \Theta(n^2)$.

### Worked Example 2: Fractional vs. 0/1 Knapsack
**Problem:** Capacity $W = 50$. Items: A `(w=10, v=60)`, B `(w=20, v=100)`, C `(w=30, v=120)`. Compare greedy ratio vs. 0/1 optimal.

**Solution:**
- Ratios: A $= 6$, B $= 5$, C $= 4$.
- Fractional greedy takes A + B + $\frac{2}{3}$C $= 60 + 100 + 80 = 240$.
- 0/1 DP takes B + C $= 100 + 120 = 220$ (whereas greedy 0/1 picking A + B yields only 160).

### Practice Questions
1. Prove that Quick Sort runs in $\Theta(n^2)$ worst case yet averages $\Theta(n \log n)$ with randomized pivot selection.
2. Construct the Huffman prefix-free code and average bits/symbol for frequencies `A:45, B:13, C:12, D:16, E:9, F:5`.
3. Why does Dijkstra's algorithm fail with negative edge weights while Bellman–Ford handles them and detects negative cycles?
4. To prove problem $Y$ is NP-complete using a known NP-complete problem $X$, which direction must the polynomial reduction go ($X \le_p Y$ or $Y \le_p X$)? Explain why.

## 4. Quick Revision Summary

- **Growth ordering:** $O(1) < O(\log n) < O(n) < O(n \log n) < O(n^2) < O(2^n) < O(n!)$.
- **DP loop order trap:** iterating capacity *forward* in 1D knapsack solves *unbounded* knapsack (reusing items), not 0/1.
- **Reduction direction trap:** always reduce *known hard* $\le_p$ *target* ($X \le_p Y$) and also prove $Y \in \text{NP}$.
- **Pseudo-polynomial caveat:** $O(nW)$ knapsack depends on numeric value $W$, which is exponential in $\log_2 W$ input bits.
- **Master Theorem gap:** does not apply when $f(n)$ is smaller/larger by only a logarithmic factor (use Akra–Bazzi or recursion trees).

## 5. References & Further Reading

- MIT OpenCourseWare — Introduction to Algorithms (6.006): https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/
- NPTEL — Design and Analysis of Algorithms: https://nptel.ac.in/courses/106106131
- arXiv — Approximation Algorithms Survey Notes: https://arxiv.org/list/cs.DS/recent
