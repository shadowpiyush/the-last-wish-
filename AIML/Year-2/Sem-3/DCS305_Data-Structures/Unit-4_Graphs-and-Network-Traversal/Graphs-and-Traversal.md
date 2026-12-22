# Graphs and Network Traversal

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `DCS305` — Data Structures
> - **Unit:** Unit 4 — Graphs and Network Traversal
> - **Topic:** Representations, BFS, DFS, topological sort, MST (Prim & Kruskal), Dijkstra shortest paths
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A graph $G = (V, E)$ models arbitrary pairwise relationships between vertices $V$ and edges $E$. Sparse graphs ($|E| \ll |V|^2$) favor **adjacency lists** taking $O(V + E)$ space; dense graphs favor an **adjacency matrix** taking $O(V^2)$ space with $O(1)$ edge lookup.

**Breadth-First Search (BFS)** explores level by level using a queue, guaranteeing shortest paths (minimum edge count) in unweighted graphs. **Depth-First Search (DFS)** plunges along a path via recursion or a stack, enabling cycle detection, connected components, and **topological sorting** of Directed Acyclic Graphs (DAGs).

For weighted connected undirected graphs, a **Minimum Spanning Tree (MST)** links all vertices with $|V| - 1$ edges of minimum total weight. **Kruskal's algorithm** sorts edges and adds safe ones using Disjoint Set Union (Union-Find); **Prim's algorithm** grows a single tree greedily from a start vertex. **Dijkstra's algorithm** finds single-source shortest paths when all edge weights are **non-negative**.

| Algorithm | Goal | Data Structure | Time Complexity | Key Constraint |
| :--- | :--- | :--- | :--- | :--- |
| BFS | Unweighted shortest path | Queue | $O(V + E)$ | Edge weights equal |
| DFS | Traversal, cycles, topo-sort | Stack / Recursion | $O(V + E)$ | DAG for topo-sort |
| Kruskal | MST | Sorted edges + DSU | $O(E \log E)$ | Undirected, connected |
| Prim | MST | Min-Heap | $O((V+E)\log V)$ | Undirected, connected |
| Dijkstra | Single-source shortest path | Min-Heap | $O((V+E)\log V)$ | Non-negative weights |

```mermaid
flowchart LR
    A["A"] -- "2" --- B["B"]
    A -- "5" --- C["C"]
    B -- "1" --- C
    B -- "4" --- D["D"]
    C -- "3" --- D
```

---

## 2. Standard Formulas, Algorithms & Code

Edge relaxation, the core step of Dijkstra's algorithm, updates distance estimate $d[v]$ along edge $(u, v)$ of weight $w(u, v) \ge 0$:

$$\text{if } d[u] + w(u, v) < d[v] \implies d[v] \leftarrow d[u] + w(u, v)$$

A tree on $|V|$ vertices always has $|E_{\text{MST}}| = |V| - 1$. In Kruskal's algorithm, Union-Find with path compression and union by rank executes each `find`/`union` in amortized $O(\alpha(V))$ time (inverse Ackermann, effectively constant).

```python
import heapq

def dijkstra(adj, src):
    dist = {v: float("inf") for v in adj}
    dist[src] = 0
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue  # skip stale entry
        for v, w in adj[u]:
            nd = d + w
            if nd < dist[v]:
                dist[v] = nd
                heapq.heappush(pq, (nd, v))
    return dist
```

---

## 3. Original Worked Examples & Practice Questions

### Solved Example 1: Kruskal's MST on the Diagram Above
**Problem:** Find the MST of vertices `{A, B, C, D}` with edges `(B,C):1, (A,B):2, (C,D):3, (B,D):4, (A,C):5`.  
**Solution:**
1. Pick `(B, C)` weight 1 — sets: `{B,C}, {A}, {D}`.
2. Pick `(A, B)` weight 2 — sets: `{A,B,C}, {D}`.
3. Pick `(C, D)` weight 3 — sets: `{A,B,C,D}` ($|V|-1 = 3$ edges reached).
Total MST weight = $1 + 2 + 3 = \mathbf{6}$. Remaining edges `(B,D)` and `(A,C)` would create cycles.

### Solved Example 2: Dijkstra's Shortest Paths from `A`
**Problem:** Using the same graph, compute shortest distances from `A`.  
**Solution:** Start: `d = {A:0, B:∞, C:∞, D:∞}`.
- Pop `(0, A)`: relax `B -> 2`, `C -> 5`.
- Pop `(2, B)`: relax `C -> min(5, 2+1)=3`, `D -> 6`.
- Pop `(3, C)`: relax `D -> min(6, 3+3)=6`.
- Pop `(6, D)`: done. Final distances: **`A:0, B:2, C:3, D:6`**.

### Practice Questions
1. Give a concrete 3-vertex directed graph with one negative edge where Dijkstra produces the wrong shortest distance.
2. Trace BFS and DFS starting at node 0 on an adjacency list where `0:[1,2], 1:[3], 2:[3,4], 3:[], 4:[]`.
3. Explain the difference between Kruskal's and Prim's edge selection rules on disconnected graphs.
4. Perform Kahn's algorithm for topological sort on edges `A→C, B→C, C→D, B→E, E→D`.

---

## 4. Quick Revision Summary

- Adjacency list beats adjacency matrix on sparse graphs in both memory and BFS/DFS speed.
- Dijkstra greedily locks in the closest unvisited vertex—valid **only** without negative edge weights (use Bellman-Ford otherwise).
- MST minimizes **total edge weight**; Dijkstra minimizes **path weight from one source**. The two trees need not match.
- **Common exam pitfalls:** Forgetting to skip stale heap entries (`if d > dist[u]`) in Dijkstra; assuming DFS gives shortest unweighted paths; confusing back edges (cycles) with cross edges in directed DFS.

---

## 5. References & Further Reading

- [Open Data Structures — Graphs](https://opendatastructures.org)
- [MIT OpenCourseWare — Algorithms (Graph Search & Shortest Paths)](https://ocw.mit.edu)
- [NPTEL — Design and Analysis of Algorithms](https://nptel.ac.in)
