# Linear Algebra, Modern/Abstract Algebra, Topology & Functional Analysis

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NMA-317` — Topology & Geometry
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Linear Algebra, Modern/Abstract Algebra, Topology & Functional Analysis (groups/rings/fields, spaces, Banach/Hilbert)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Conceptual Map

This cluster forms the structural backbone of modern mathematics. Linear algebra develops spectral decompositions and canonical forms; abstract algebra classifies groups, rings, and field extensions; point-set topology generalizes continuity and compactness; and functional analysis applies completeness and inner products to infinite-dimensional operator spaces.

```mermaid
flowchart TD
    A["Linear Algebra: Vector Spaces, Rank-Nullity, Spectral & SVD"] --> B["Abstract Algebra: Groups, Sylow, Rings, PID/UFD & Galois"]
    C["Point-Set Topology: Open Sets, Compactness & Connectedness"] --> D["Banach Spaces: Completeness, Hahn-Banach & Open Mapping"]
    A --> D
    D --> E["Hilbert Spaces: Riesz Representation & Self-Adjoint Operators"]
```

| Subject | Signature Structural Theorem | Typical Exam Problem |
|---|---|---|
| **Linear Algebra** | Spectral Theorem, Jordan Normal Form, SVD | Diagonalizability, minimal vs characteristic polynomial |
| **Group Theory** | First Isomorphism, Lagrange, Sylow I–III | Proving a group of order $pq$ or $12$ is not simple |
| **Rings & Fields** | $\mathbb{Z}$-/$\mathbb{F}[x]$-PID, Eisenstein, Galois correspondence | Checking irreducibility; computing $[K:\mathbb{Q}]$ and $\operatorname{Gal}(K/\mathbb{Q})$ |
| **Topology** | Tychonoff, Urysohn's Lemma, Heine–Borel | Comparing quotient/product topologies; Hausdorff + compact $\implies$ closed |
| **Functional Analysis** | Hahn–Banach, Open Mapping, Uniform Boundedness, Riesz | Showing $T$ is bounded/closed; dual space $(L^p)^* \cong L^q$ |

## 2. Key Theorems, Governing Equations & Reference Tables

### Sylow Counting & Ring Hierarchy
For a finite group $G$ of order $|G| = p^k m$ ($\gcd(p,m)=1$), the number $n_p$ of Sylow $p$-subgroups satisfies:

$$n_p \equiv 1 \pmod{p} \quad \text{and} \quad n_p \mid m$$

Integral domain containment hierarchy: **Field $\subset$ Euclidean Domain (ED) $\subset$ Principal Ideal Domain (PID) $\subset$ Unique Factorization Domain (UFD) $\subset$ Integral Domain**.

### Key Banach & Hilbert Space Theorems

| Theorem | Statement (Compact Exam Form) |
|---|---|
| **Hahn–Banach** | Bounded linear functional on subspace $Y \subset X$ extends to $X$ with equal norm |
| **Open Mapping** | Surjective bounded linear operator $T: X \to Y$ between Banach spaces is open |
| **Closed Graph** | Linear $T: X \to Y$ (Banach) is bounded iff its graph $\{(x,Tx)\}$ is closed |
| **Riesz Representation** | Every $\varphi \in \mathcal{H}^*$ on Hilbert space $\mathcal{H}$ has unique $y \in \mathcal{H}$ with $\varphi(x)=\langle x, y\rangle$ |

### Spectral & Singular Value Decompositions
Every normal matrix ($A^*A = AA^*$) is unitarily diagonalizable ($A = U\Lambda U^*$). Every $m\times n$ matrix $A$ admits an SVD $A = U\Sigma V^*$ with $\sigma_i = \sqrt{\lambda_i(A^*A)} \ge 0$, where $\|A\|_2 = \sigma_1$ and $\operatorname{rank}(A) = \#\{\sigma_i > 0\}$.

## 3. Original Worked Examples

### Example 1: Proving Every Group of Order `15` Is Cyclic
**Problem:** Let $|G| = 15 = 3 \times 5$. Show that $G \cong \mathbb{Z}_{15}$.

**Solution:**
1. By Sylow's theorems, $n_3 \mid 5$ and $n_3 \equiv 1 \pmod 3 \implies n_3 = 1$.
2. Similarly, $n_5 \mid 3$ and $n_5 \equiv 1 \pmod 5 \implies n_5 = 1$.
3. Unique Sylow subgroups are normal: $P_3 \trianglelefteq G$ and $P_5 \trianglelefteq G$, with $P_3 \cong \mathbb{Z}_3$ and $P_5 \cong \mathbb{Z}_5$.
4. Since $|P_3 \cap P_5|$ divides $\gcd(3,5) = 1$, $P_3 \cap P_5 = \{e\}$. Also $|P_3 P_5| = \frac{3\cdot 5}{1} = 15 = |G|$.
5. By the internal direct product theorem, $G \cong P_3 \times P_5 \cong \mathbb{Z}_3 \times \mathbb{Z}_5 \cong \mathbb{Z}_{15}$ (since $\gcd(3,5)=1$).

### Example 2: Closedness & Norm of a Multiplication Operator on $L^2[0,1]$
**Problem:** Define $(Tf)(x) = x f(x)$ on $\mathcal{H} = L^2[0,1]$. Show $T$ is bounded, self-adjoint, and compute $\|T\|$.

**Solution:**
1. **Boundedness:** For $x \in [0,1]$, $|xf(x)|^2 \le |f(x)|^2$, so $\|Tf\|_2 \le \|f\|_2$, hence $\|T\| \le 1$.
2. **Exact norm:** Choose $f_n = \sqrt{n}\,\mathbf{1}_{[1-1/n, 1]}$ ($\|f_n\|_2 = 1$). Then $\|Tf_n\|_2^2 = n\int_{1-1/n}^1 x^2\,dx = \frac{n}{3}(1-(1-1/n)^3) \to 1$ as $n\to\infty$. Thus **$\|T\| = 1$** (even though $T$ has no eigenvalues!).
3. **Self-adjoint:** $\langle Tf, g\rangle = \int_0^1 x f(x)\overline{g(x)}\,dx = \langle f, Tg\rangle$ since $x \in \mathbb{R}$, so $T^* = T$.

## 4. Quick Revision Summary & Practice Questions

1. Find the Jordan normal form of a $4\times 4$ matrix with characteristic polynomial $(x-2)^4$, minimal polynomial $(x-2)^2$, and geometric multiplicity $2$ for $\lambda = 2$.
2. Use Eisenstein's criterion (possibly after a linear substitution $x \mapsto x+1$) to prove that the $p$-th cyclotomic polynomial $\Phi_p(x) = x^{p-1} + \dots + 1$ is irreducible over $\mathbb{Q}$.
3. Prove that a continuous bijection $f: X \to Y$ from a compact space $X$ to a Hausdorff space $Y$ is a homeomorphism.
4. Show that in a Hilbert space $\mathcal{H}$, a closed convex nonempty subset $C$ contains a unique element of minimum norm, and apply this to prove $\mathcal{H} = M \oplus M^\perp$ for closed subspaces $M$.

## 5. References & Further Reading — Common Pitfalls & Open References

- **Conflating characteristic & minimal polynomials:** Two matrices share eigenvalues and algebraic multiplicities yet fail to be similar if their minimal polynomials (or Jordan block sizes) differ.
- **Misapplying Galois degree:** The fixed field degree equals $|\operatorname{Gal}(K/F)|$ only when $K/F$ is both **normal** and **separable**; e.g., $\mathbb{Q}(\sqrt[3]{2})/\mathbb{Q}$ is not normal.
- **Forgetting completeness in Banach theorems:** Open Mapping, Closed Graph, and Uniform Boundedness fail on incomplete normed spaces (e.g., polynomials with the sup norm).
- **Expecting spectrum = eigenvalues in infinite dimensions:** The multiplication operator $(Tf)(x) = xf(x)$ on $L^2[0,1]$ has spectrum $\sigma(T) = [0,1]$ with *zero* eigenvalues.

**Open References:**
- [Mathematics LibreTexts — Abstract Algebra & Linear Algebra](https://math.libretexts.org/Bookshelves/Abstract_and_Geometric_Algebra)
- [MIT OpenCourseWare — Linear Algebra & Functional Analysis](https://ocw.mit.edu/courses/18-102-introduction-to-functional-analysis-spring-2021/)
- [NPTEL — Topology & Algebra Courses](https://nptel.ac.in/)
