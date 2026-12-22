# Artificial Intelligence (`DCS504`)

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `DCS504` — Artificial Intelligence
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Search (BFS/DFS/A*), Minimax/Alpha-Beta, FOL/Resolution, Bayes Nets, and MDPs/RL
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown

Artificial intelligence constructs rational agents that perceive environments, reason under logic or uncertainty, plan action sequences, and learn optimal policies. Classical **state-space search** distinguishes uninformed strategies (BFS, DFS, UCS, IDS) from heuristic **informed search** (**A\***), which expands nodes minimizing estimated total cost $f(n) = g(n) + h(n)$.

In multi-agent competitive games, **Minimax** evaluates worst-case optimal moves while **Alpha–Beta pruning** discards provably irrelevant subtrees without changing the root value. Symbolic reasoning uses **First-Order Logic (FOL)** converted to Conjunctive Normal Form (CNF) for **resolution refutation**. Probabilistic reasoning models conditional independence using **Bayesian networks**, and sequential decision-making under stochastic transitions uses **Markov Decision Processes (MDPs)** and Reinforcement Learning (RL).

```mermaid
flowchart LR
    Env["Environment"] -->|"Percept / State s"| Agent["Rational Agent"]
    Agent --> Search["Search & Planning (A*, Minimax)"]
    Agent --> Logic["Logic & Inference (FOL, Bayes Nets)"]
    Agent --> RL["MDP / RL Policy pi(s)"]
    Search --> Act["Action a"]
    Logic --> Act
    RL --> Act
    Act --> Env
```

| Algorithm | Complete? | Optimal? | Time / Space (depth $d$, branching $b$) |
| :--- | :--- | :--- | :--- |
| BFS | Yes (finite $b$) | Yes (unit costs) | $O(b^d)$ / $O(b^d)$ |
| DFS | No (cycles / infinite) | No | $O(b^m)$ / $O(bm)$ |
| IDS | Yes | Yes (unit costs) | $O(b^d)$ / $O(bd)$ |
| A\* | Yes (admissible $h$) | Yes (tree: adm., graph: consistent) | Exp. worst / $O(b^d)$ |

## 2. Standard Formulas, Algorithms & Code

A heuristic is **admissible** if $0 \le h(n) \le h^*(n)$ (never overestimates) and **consistent (monotone)** if $h(n) \le c(n, a, n') + h(n')$.

The **Bellman Optimality Equation** for an MDP $(S, A, P, R, \gamma)$ and the **Q-learning** TD update:

$$V^*(s) = \max_{a \in A} \sum_{s'} P(s' \mid s, a)\bigl[R(s, a, s') + \gamma V^*(s')\bigr]$$

$$Q(s,a) \leftarrow Q(s,a) + \alpha \Bigl[r + \gamma \max_{a'} Q(s', a') - Q(s,a)\Bigr]$$

```python
import heapq

def a_star(start, goal, neighbors, h):
    pq = [(h(start), 0, start)]
    best_g = {start: 0}
    while pq:
        f, g, node = heapq.heappop(pq)
        if node == goal:
            return g
        if g > best_g.get(node, float("inf")):
            continue
        for nxt, cost in neighbors(node):
            ng = g + cost
            if ng < best_g.get(nxt, float("inf")):
                best_g[nxt] = ng
                heapq.heappush(pq, (ng + h(nxt), ng, nxt))
    return float("inf")
```

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: Alpha–Beta Pruning Trace
**Problem:** A MAX root has two MIN children `L` and `R`. Leaves under `L` are `[3, 5]`; leaves under `R` are `[2, 9]`. Trace pruning.

**Solution:**
- Evaluate `L`: `min(3, 5) = 3`. Root updates lower bound $\alpha = 3$ ($\beta = +\infty$).
- Visit `R`: first leaf is `2`, so `R` gets upper bound $\beta = 2$.
- Since $\alpha = 3 \ge \beta = 2$, **prune** leaf `9` under `R` (MAX already guarantees 3 from `L`). Root returns `3`.

### Worked Example 2: Value Iteration Step
**Problem:** State `S` has action `a` moving to terminal goal `G` (reward `+10`, $V(G)=0$) with probability `0.8` or back to `S` (reward `0`, old $V(S)=0$) with `0.2`. With $\gamma = 0.9$, compute new $V_1(S)$.

**Solution:**
- $V_1(S) = 0.8(10 + 0.9 \cdot 0) + 0.2(0 + 0.9 \cdot 0) = 8.0$.

### Practice Questions
1. Show that if heuristic $h_2(n) \ge h_1(n)$ for all $n$ and both are admissible, $h_2$ dominates $h_1$ (expands no more nodes).
2. Convert $\forall x\, [\text{Student}(x) \to \exists y\, \text{Takes}(x, y)]$ to CNF via Skolemization.
3. Explain the three Bayes net d-separation triples: chain, fork, and collider ("explaining away").
4. Contrast model-based planning (Value/Policy Iteration) against model-free RL (Q-learning vs. SARSA).

## 4. Quick Revision Summary

- **A\* optimality trap:** admissibility suffices for *tree* search, whereas *graph* search with a closed set requires consistency (monotonicity) to prevent reopening states.
- **Alpha–Beta ordering:** best-case move ordering halves the effective exponent, dropping search from $O(b^d)$ to $O(b^{d/2})$.
- **Resolution refutation:** negate the goal theorem, add to CNF knowledge base, and derive the empty clause `□` to prove entailment.
- **Collider trap:** conditioning on a common effect makes previously independent parents *dependent*.
- **Discount factor $\gamma$:** values near `0` make agents myopic; values near `1` prioritize long-term cumulative reward.

## 5. References & Further Reading

- MIT OpenCourseWare — Artificial Intelligence (6.034): https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/
- NPTEL — Artificial Intelligence: Search Methods for Problem Solving: https://nptel.ac.in/courses/106106126
- arXiv — Artificial Intelligence Research Feed: https://arxiv.org/list/cs.AI/recent
