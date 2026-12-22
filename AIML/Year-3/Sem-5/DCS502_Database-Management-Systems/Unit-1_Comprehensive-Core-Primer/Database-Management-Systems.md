# Database Management Systems (`DCS502`)

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `DCS502` — Database Management Systems
> - **Unit:** Comprehensive Core Primer
> - **Topic:** ER Modeling, Relational Algebra, SQL, Normalization, ACID, B+-Trees, and Concurrency
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown

A relational DBMS enforces structural integrity, declarative querying, fast indexed lookup, and crash-safe concurrent updates. Design starts conceptually with **Entity–Relationship (ER)** diagrams (entities, attributes, cardinalities, weak entities), maps into relational tables, and eliminates update/insertion/deletion anomalies through **normalization** (`1NF` -> `2NF` -> `3NF` -> `BCNF`) using functional dependencies (FDs).

Query execution compiles declarative **SQL** into physical operator plans grounded in **relational algebra** ($\sigma$ select, $\pi$ project, $\bowtie$ join). Storage engines maintain **B+-tree** indexes (all records/pointers at leaf level linked for fast range scans) and guarantee **ACID** transactions via write-ahead logging (WAL), **Two-Phase Locking (2PL)**, or Multi-Version Concurrency Control (**MVCC**).

```mermaid
flowchart LR
    SQL["SQL Query"] --> Parser["Parser & Catalog"]
    Parser --> Opt["Query Optimizer (RA Plan)"]
    Opt --> Exec["Execution Engine"]
    Exec --> Lock["Concurrency (2PL / MVCC)"]
    Exec --> Buf["Buffer Pool & B+-Trees"]
    Buf --> WAL["WAL Log & Disk Pages"]
```

| Normal Form | Eliminates | Formal Rule (for non-trivial FD $X \to Y$) |
| :--- | :--- | :--- |
| 1NF | Repeating groups / nested sets | Every attribute holds atomic values |
| 2NF | Partial dependencies | No non-prime attr depends on proper subset of key |
| 3NF | Transitive dependencies | $X$ is superkey OR $Y$ is prime attribute |
| BCNF | Every FD redundancy | $X$ MUST be a superkey |

## 2. Standard Formulas, Algorithms & Code

A decomposition of $R$ into $R_1, R_2$ is **lossless-join** if and only if:

$$(R_1 \cap R_2) \to R_1 \quad \text{or} \quad (R_1 \cap R_2) \to R_2$$

**ACID guarantees:** Atomicity (all-or-nothing via undo/WAL), Consistency (integrity constraints preserved), Isolation (serializability via locks/MVCC), Durability (committed updates survive crashes via redo/fsync).

```sql
-- Top 2 highest-paid employees per department using a window function
SELECT dept_id, emp_name, salary
FROM (
    SELECT dept_id, emp_name, salary,
           DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rnk
    FROM employees
) ranked
WHERE rnk <= 2;
```

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: Finding Candidate Keys & Highest Normal Form
**Problem:** Given $R(A, B, C, D)$ with FDs $\{A \to B,\; B \to C,\; C \to D\}$, find the candidate key and highest normal form.

**Solution:**
- Compute closure $A^+ = \{A, B, C, D\}$; no other attribute can derive $A$. Unique candidate key is `{A}`.
- $B \to C$: `B` is not a superkey and `C` is non-prime $\Rightarrow$ violates **3NF** (transitive dependency `A -> B -> C`).
- No composite key exists, so no partial dependency $\Rightarrow$ highest normal form is **2NF**.

### Worked Example 2: Conflict Serializability Check
**Problem:** Test schedule $S = R_1(X), W_1(X), R_2(X), W_2(X), R_1(Y), W_1(Y)$.

**Solution:**
- Conflicting ops on `X`: $T_1 \to T_2$ (`W1(X)` before `R2(X)` and `W2(X)`, `R1(X)` before `W2(X)`).
- No conflict edges from $T_2 \to T_1$ on `Y`.
- Precedence graph is acyclic ($T_1 \to T_2$), so $S$ is **conflict serializable** (equivalent to serial order $T_1, T_2$).

### Practice Questions
1. Explain why BCNF decomposition guarantees lossless join but may fail to be **dependency-preserving** (give a classic counterexample).
2. Compare clustered vs. non-clustered B+-tree indexes regarding leaf payload and range-scan disk seeks.
3. Describe dirty read, non-repeatable read, and phantom read, mapping each to SQL isolation levels (`READ COMMITTED`, `REPEATABLE READ`, `SERIALIZABLE`).
4. Write a relational algebra expression and equivalent SQL query to find students enrolled in *all* courses offered by the CS department (division operation).

## 4. Quick Revision Summary

- **3NF vs. BCNF:** 3NF always permits a lossless, dependency-preserving decomposition; BCNF removes all FD redundancy but can split an FD across tables.
- **View vs. conflict serializability:** every conflict-serializable schedule is view-serializable; the converse fails only with blind writes.
- **SQL `NULL` pitfall:** `col = NULL` evaluates to `UNKNOWN`; always use `IS NULL` / `IS NOT NULL`.
- **`HAVING` vs. `WHERE`:** `WHERE` filters rows *before* grouping; `HAVING` filters groups *after* aggregation.
- **Strict 2PL:** holds all exclusive locks until commit/abort, preventing cascading rollbacks.

## 5. References & Further Reading

- PostgreSQL Official Documentation (SQL, Indexes, MVCC): https://www.postgresql.org/docs/current/
- NPTEL — Database Management System: https://nptel.ac.in/courses/106105175
- MIT OpenCourseWare — Database Systems (6.830): https://ocw.mit.edu/courses/6-830-database-systems-fall-2010/
