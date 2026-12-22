# Discrete Mathematics (`DCS303`)

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `DCS303` — Discrete Mathematics
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Logic, Sets, Relations, Posets, Combinatorics, Recurrences, Graphs, and Groups
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown

Discrete mathematics supplies the formal language behind algorithms, databases, formal verification, and cryptography. **Propositional and predicate logic** model truth values and quantified reasoning. **Relations** generalize functions: equivalence relations partition sets (reflexive, symmetric, transitive), while **partial orders (posets)** arrange elements hierarchically (reflexive, antisymmetric, transitive) and yield Hasse diagrams and lattices.

**Combinatorics** and **recurrence relations** count valid configurations and analyze algorithm cost. **Graph theory** models networks, connectivity, shortest paths, and planarity. **Algebraic structures** (groups, rings, fields) anchor error-correcting codes and public-key cryptography.

```mermaid
flowchart TD
    Logic["Logic & Proofs"] --> Sets["Sets & Functions"]
    Sets --> Rel["Relations"]
    Rel --> Eq["Equivalence (Partitions)"]
    Rel --> Poset["Posets & Lattices"]
    Sets --> Comb["Combinatorics & Recurrences"]
    Comb --> Graph["Graph Theory (Euler, Planar, Coloring)"]
    Sets --> Alg["Algebraic Structures (Group -> Ring -> Field)"]
```

| Structure | Required Axioms | Computer Science Application |
| :--- | :--- | :--- |
| Semigroup | Closure, Associativity | String concatenation |
| Monoid | + Identity | MapReduce fold operations |
| Group $(G, *)$ | + Inverses | Symmetry, elliptic-curve crypto |
| Equivalence Relation | Reflexive, Symmetric, Transitive | Modular arithmetic classes |
| Poset $(P, \preceq)$ | Reflexive, Antisymmetric, Transitive | Dependency topological sorting |

## 2. Standard Formulas, Algorithms & Code

Key counting, graph, and recurrence identities used frequently in exams:

$$|A \cup B \cup C| = \sum |A_i| - \sum |A_i \cap A_j| + |A \cap B \cap C|$$

$$\sum_{v \in V} \deg(v) = 2|E|, \qquad |V| - |E| + |F| = 2 \text{ (connected planar graph)}$$

For a linear homogeneous recurrence $a_n = c_1 a_{n-1} + c_2 a_{n-2}$ with distinct characteristic roots $r_1, r_2$, the general solution is $a_n = \alpha r_1^n + \beta r_2^n$. By **Lagrange's theorem**, the order of any subgroup $H$ of a finite group $G$ divides $|G|$.

```python
# Check transitivity of a relation represented as set of pairs (u, v)
def is_transitive(pairs):
    pair_set = set(pairs)
    for a, b in pair_set:
        for c, d in pair_set:
            if b == c and (a, d) not in pair_set:
                return False
    return True
```

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: Solving a Recurrence Relation
**Problem:** Solve $a_n = 5a_{n-1} - 6a_{n-2}$ for $n \ge 2$ with $a_0 = 2$, $a_1 = 5$.

**Solution:**
- Characteristic equation: $r^2 - 5r + 6 = 0 \Rightarrow (r - 2)(r - 3) = 0$, roots $r_1 = 2, r_2 = 3$.
- General form: $a_n = \alpha 2^n + \beta 3^n$.
- Apply base cases: $\alpha + \beta = 2$ and $2\alpha + 3\beta = 5 \Rightarrow \beta = 1, \alpha = 1$.
- Final closed form: $a_n = 2^n + 3^n$.

### Worked Example 2: Inclusion–Exclusion Counting
**Problem:** How many integers in $\{1, \dots, 120\}$ are divisible by 2, 3, or 5?

**Solution:**
- $|A_2|=60, |A_3|=40, |A_5|=24$.
- Pairwise: $|A_6|=20, |A_{10}|=12, |A_{15}|=8$; triple: $|A_{30}|=4$.
- Total: $(60 + 40 + 24) - (20 + 12 + 8) + 4 = 88$.

### Practice Questions
1. Prove by contradiction or truth table that $(p \to q) \equiv (\neg q \to \neg p)$ (contrapositive), whereas the converse is not logically equivalent.
2. Draw the Hasse diagram for the divisibility poset on $\{1, 2, 3, 6, 12\}$ and identify maximal, minimal, greatest, and least elements.
3. State the necessary and sufficient vertex-degree condition for an undirected connected graph to have an Eulerian circuit vs. an Eulerian trail.
4. Show that $(\mathbb{Z}_5 \setminus \{0\}, \times_5)$ is an abelian group and list the order of each element.

## 4. Quick Revision Summary

- **De Morgan's Laws:** $\neg(p \land q) \equiv \neg p \lor \neg q$ and $\neg(\forall x\, P(x)) \equiv \exists x\, \neg P(x)$.
- **Pigeonhole Principle:** placing $n+1$ items into $n$ bins forces at least one bin with $\ge 2$ items.
- **Implication trap:** $p \to q$ is *true* whenever premise $p$ is false (vacuous truth).
- **Antisymmetry trap:** a relation is *not* antisymmetric simply by failing symmetry; it forbids both $(a,b)$ and $(b,a)$ when $a \ne b$.
- **Planarity bound:** any simple connected planar graph with $|V| \ge 3$ satisfies $|E| \le 3|V| - 6$.

## 5. References & Further Reading

- MIT OpenCourseWare — Mathematics for Computer Science (6.042J): https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/
- NPTEL — Discrete Mathematics: https://nptel.ac.in/courses/106106094
- OpenStax — Calculus / Mathematical Logic Supplements: https://openstax.org/subjects/math
