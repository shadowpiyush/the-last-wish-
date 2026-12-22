# Matrices and Linear Algebra

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `NMA-101` — Engineering Mathematics-I
> - **Unit:** Unit 4 — Matrices and Linear Algebra
> - **Topic:** Matrices and Linear Algebra (Rank, Echelon Form, Systems of Linear Equations, Vector Spaces, Eigenvalues & Eigenvectors, Cayley–Hamilton Theorem, Diagonalization, Orthogonal & Symmetric Matrices)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Linear algebra is the computational backbone of structural truss solvers, circuit nodal analysis, robotics kinematics, quantum mechanics, and every modern machine learning pipeline. A matrix $A \in \mathbb{R}^{m \times n}$ represents both a compact table of coefficients and a **linear transformation** stretching, rotating, or projecting vectors between spaces.

### Core Workflow for Linear Systems & Spectral Analysis

```mermaid
flowchart LR
    A["Linear System A x = b"] --> B["Augmented Matrix [A | b]"]
    B --> C["Row Echelon Form<br/>(Gauss Elimination)"]
    C --> D["Compare rank(A) vs rank([A|b])"]
    D -- "Equal = n" --> E["Unique Solution"]
    D -- "Equal < n" --> F["Infinite Solutions<br/>(n - r free params)"]
    D -- "rank(A) < rank([A|b])" --> G["Inconsistent<br/>(No Solution)"]
```

- **Rank of a Matrix:** The maximum number of linearly independent rows (always equal to linearly independent columns). Elementary row operations preserve rank.
- **Rouché–Capelli Consistency Criterion:** Compare $\text{rank}(A)$ against $\text{rank}([A|b])$ to immediately distinguish unique, infinite, and impossible solutions without guessing.
- **Eigenvalues & Eigenvectors:** Along special directions $\mathbf{v} \neq \mathbf{0}$, a square matrix $A$ acts as pure scaling: $A\mathbf{v} = \lambda\mathbf{v}$. Eigenvalues reveal natural vibration frequencies, stability poles, and principal variance directions (PCA).
- **Cayley–Hamilton Theorem:** Every square matrix satisfies its own characteristic polynomial, giving a fast algebraic route to compute $A^{-1}$ and high powers $A^k$.
- **Diagonalization & Orthogonality:** Real symmetric matrices ($A^T = A$) enjoy two extraordinary gifts: all eigenvalues are real, and eigenvectors from distinct eigenvalues are automatically mutually perpendicular—allowing clean orthogonal diagonalization $A = Q \Lambda Q^T$.

---

## 2. Standard Formulas, Derivations & Theorems

### 2.1 Rank–Nullity Theorem
For any $m \times n$ matrix $A$:
$$\text{rank}(A) + \text{nullity}(A) = n$$

### 2.2 Eigenvalue Equation & Characteristic Polynomial
For square $A \in \mathbb{R}^{n \times n}$:
$$\det(A - \lambda I) = 0$$
Quick consistency checks (always verify during exams!):
- **Trace identity:** $\sum_{i=1}^n \lambda_i = \operatorname{tr}(A) = \sum_{i=1}^n a_{ii}$
- **Determinant identity:** $\prod_{i=1}^n \lambda_i = \det(A)$

### 2.3 Diagonalization
If $A$ possesses $n$ linearly independent eigenvectors placed as columns of $P$:
$$P^{-1} A P = D = \operatorname{diag}(\lambda_1, \ldots, \lambda_n) \implies A^k = P D^k P^{-1}$$
For a real symmetric matrix, normalizing eigenvectors gives orthogonal $Q$ with $Q^{-1} = Q^T$, so $A = Q D Q^T$.

### 2.4 Cayley–Hamilton Theorem
If $p(\lambda) = \det(A - \lambda I) = (-1)^n(\lambda^n + c_{n-1}\lambda^{n-1} + \cdots + c_0)$, then:
$$A^n + c_{n-1} A^{n-1} + \cdots + c_1 A + c_0 I = \mathbf{0}$$
When $c_0 \neq 0$ (i.e., $A$ is invertible), multiplying through by $A^{-1}$ isolates:
$$A^{-1} = -\frac{1}{c_0}\left(A^{n-1} + c_{n-1} A^{n-2} + \cdots + c_1 I\right)$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Eigenvalues, Eigenvectors & Matrix Power via Diagonalization
**Problem:** Find the eigenvalues and eigenvectors of $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$ and compute $A^4$.

**Solution:**
1. Characteristic polynomial:
   $$\det\begin{pmatrix} 4-\lambda & 1 \\ 2 & 3-\lambda \end{pmatrix} = (4-\lambda)(3-\lambda) - 2 = \lambda^2 - 7\lambda + 10 = (\lambda - 5)(\lambda - 2) = 0$$
   Eigenvalues: $\lambda_1 = 5$, $\lambda_2 = 2$. Check: $\text{sum} = 7 = \operatorname{tr}(A)$, $\text{product} = 10 = 12 - 2 = \det(A)$. ✅
2. Eigenvectors:
   - For $\lambda_1 = 5$: $(A - 5I)\mathbf{v} = \begin{pmatrix}-1 & 1\\ 2 & -2\end{pmatrix}\mathbf{v} = \mathbf{0} \implies \mathbf{v}_1 = \begin{pmatrix}1\\1\end{pmatrix}$.
   - For $\lambda_2 = 2$: $(A - 2I)\mathbf{v} = \begin{pmatrix}2 & 1\\ 2 & 1\end{pmatrix}\mathbf{v} = \mathbf{0} \implies \mathbf{v}_2 = \begin{pmatrix}1\\-2\end{pmatrix}$.
3. Diagonalize: $P = \begin{pmatrix}1 & 1\\ 1 & -2\end{pmatrix}$, $\det P = -3$, $P^{-1} = -\frac{1}{3}\begin{pmatrix}-2 & -1\\ -1 & 1\end{pmatrix} = \frac{1}{3}\begin{pmatrix}2 & 1\\ 1 & -1\end{pmatrix}$.
4. Compute $A^4 = P \operatorname{diag}(5^4, 2^4) P^{-1} = P \begin{pmatrix}625 & 0\\ 0 & 16\end{pmatrix} P^{-1}$:
   $$A^4 = \frac{1}{3}\begin{pmatrix}625 & 16\\ 625 & -32\end{pmatrix}\begin{pmatrix}2 & 1\\ 1 & -1\end{pmatrix} = \frac{1}{3}\begin{pmatrix}1266 & 609\\ 1218 & 657\end{pmatrix} = \begin{pmatrix}422 & 203\\ 406 & 219\end{pmatrix}$$

### Worked Example 2 — Quick Python Verification Script (Original)
```python
import numpy as np

A = np.array([[4, 1], [2, 3]], dtype=float)
vals, vecs = np.linalg.eig(A)
print("Eigenvalues:", vals)
print("A^4:\n", np.linalg.matrix_power(A, 4))
```

### Practice Questions (Exam-Style)
1. Determine for which values of $k$ the system $x + y + z = 1$, $x + 2y + 4z = k$, $x + 4y + 10z = k^2$ has a solution.
2. Verify the Cayley–Hamilton theorem for $B = \begin{pmatrix} 2 & -1 & 1 \\ -1 & 2 & -1 \\ 1 & -1 & 2 \end{pmatrix}$ and find $B^{-1}$.
3. Explain why a defective (non-diagonalizable) matrix such as $\begin{pmatrix}3 & 1\\ 0 & 3\end{pmatrix}$ lacks a full eigenbasis.
4. Orthogonally diagonalize the symmetric matrix $S = \begin{pmatrix} 2 & 2 \\ 2 & 5 \end{pmatrix}$.

---

## 4. Quick Revision Summary

- **Trace & Determinant Check:** Always check $\sum \lambda_i = \operatorname{tr}(A)$ and $\prod \lambda_i = \det(A)$ immediately after factoring $\det(A - \lambda I)$.
- **Symmetric Matrix Guarantee:** Real symmetric $\implies$ real eigenvalues + orthogonal eigenbasis for distinct eigenvalues.
- **Common Exam Pitfalls:**
  - Claiming repeated eigenvalues *always* prevent diagonalization (false—the identity matrix has repeated $\lambda = 1$ and is already diagonal; geometric multiplicity must match algebraic multiplicity).
  - Forgetting column operations are illegal when solving $A\mathbf{x} = \mathbf{b}$ (use row operations only on $[A|\mathbf{b}]$).

---

## 5. References & Further Reading

1. **Jim Hefferon (Saint Michael's College)** — *Linear Algebra* (Open Textbook). Official URL: https://hefferon.net/linearalgebra/
2. **MIT OpenCourseWare** — Gilbert Strang, *18.06SC Linear Algebra*. Official URL: https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/
3. **NPTEL / SWAYAM** — *Linear Algebra for Engineers*. Official URL: https://nptel.ac.in/
4. **Mathematics LibreTexts** — *A First Course in Linear Algebra*. Official URL: https://math.libretexts.org/
