# Real Analysis, Measure Theory & Complex Analysis

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 5, Semester 10
> - **Subject:** `NMA-514` — Program Core Course-VII (Measure Theory & Advanced Analysis)
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Real Analysis, Measure Theory & Complex Analysis (sequences, Lebesgue, Cauchy-Riemann, residues, conformal maps)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Conceptual Map

This core sequence builds rigorous analytic machinery: completeness and compactness on $\mathbb{R}^n$, $\sigma$-algebras and Lebesgue integration, and the rigidity of holomorphic functions on $\mathbb{C}$. Exams prioritize epsilon–delta proofs, verifying hypotheses before interchanging limits and integrals (MCT/DCT/Fubini), classifying isolated singularities, and evaluating real integrals via contour integration.

```mermaid
flowchart TD
    A["Completeness, Compactness & Metric Spaces"] --> B["Continuity, Uniform Convergence & Riemann Integration"]
    B --> C["Sigma-Algebras, Lebesgue Measure & MCT/DCT/Fatou"]
    C --> D["Product Measures, Fubini-Tonelli & Lp Spaces"]
    A --> E["Holomorphic Functions & Cauchy-Riemann Equations"]
    E --> F["Cauchy Integral Theorem, Laurent Series & Residues"]
    F --> G["Conformal Maps, Rouche's Theorem & Contour Integrals"]
```

| Domain | Cornerstone Result | Classic Exam Proof / Task |
|---|---|---|
| **Real Analysis** | Heine–Borel, Bolzano–Weierstrass, Weierstrass M-test | Uniform vs pointwise convergence; interchange of $\sum$ and $\int$ |
| **Measure Theory** | MCT, Fatou's Lemma, DCT, Fubini–Tonelli | Evaluating $\lim \int f_n\,d\mu$; showing null-set invariance |
| **Holomorphicity** | Cauchy–Riemann + continuity of partials; Liouville | Constructing harmonic conjugates; proving FTA |
| **Residue Calculus** | Cauchy's Residue Theorem, Jordan's Lemma | Indented contours, branch cuts, real trigonometric/rational integrals |
| **Conformal & Zeros** | Argument Principle, Rouché's Theorem, Möbius maps | Counting polynomial roots inside an annulus or unit disk |

## 2. Key Theorems, Governing Equations & Reference Tables

### Convergence Theorems (Measure Space $(X, \mathcal{M}, \mu)$)

| Theorem | Key Hypotheses | Conclusion |
|---|---|---|
| **Monotone Convergence (MCT)** | $0 \le f_1 \le f_2 \le \dots$ measurable | $\lim \int f_n\,d\mu = \int (\lim f_n)\,d\mu$ |
| **Fatou's Lemma** | $f_n \ge 0$ measurable | $\int (\liminf f_n)\,d\mu \le \liminf \int f_n\,d\mu$ |
| **Dominated Convergence (DCT)** | $f_n \to f$ a.e., $|f_n| \le g$ with $g \in L^1$ | $\lim \int f_n\,d\mu = \int f\,d\mu$ |

### Cauchy–Riemann & Cauchy Integral Formula
For $f(z) = u(x,y) + i v(x,y)$ holomorphic on a domain $D$, the Cauchy–Riemann equations hold:

$$\frac{\partial u}{\partial x} = \frac{\partial v}{\partial y}, \qquad \frac{\partial u}{\partial y} = -\frac{\partial v}{\partial x}$$

For any positively oriented simple closed curve $\gamma$ enclosing $z_0$ (with $f$ holomorphic inside and on $\gamma$):

$$f^{(n)}(z_0) = \frac{n!}{2\pi i}\oint_\gamma \frac{f(z)}{(z-z_0)^{n+1}}\,dz$$

### Residue Theorem & Pole Formula
If $f$ is meromorphic inside $\gamma$ with isolated singularities $z_1,\dots,z_k$:

$$\oint_\gamma f(z)\,dz = 2\pi i\sum_{j=1}^k \operatorname{Res}(f, z_j)$$

For a pole of order $m$ at $z_0$:

$$\operatorname{Res}(f, z_0) = \frac{1}{(m-1)!}\lim_{z\to z_0}\frac{d^{m-1}}{dz^{m-1}}\!\left[(z-z_0)^m f(z)\right]$$

## 3. Original Worked Examples

### Example 1: Applying DCT to Evaluate a Limit of Integrals
**Problem:** Compute $\lim_{n\to\infty} \int_0^\infty \frac{n\sin(x/n)}{x(1+x^2)}\,dx$.

**Solution:**
1. Let $f_n(x) = \frac{n\sin(x/n)}{x(1+x^2)}$. As $n\to\infty$, $\frac{\sin(x/n)}{x/n} \to 1$, so $f_n(x) \to \frac{1}{1+x^2}$ pointwise for every $x > 0$.
2. Using the elementary inequality $|\sin u| \le |u|$ for all $u \in \mathbb{R}$:
   $$|f_n(x)| \le \frac{n(x/n)}{x(1+x^2)} = \frac{1}{1+x^2} =: g(x)$$
3. Clearly $g \in L^1(0,\infty)$ since $\int_0^\infty \frac{dx}{1+x^2} = \frac{\pi}{2} < \infty$.
4. By Lebesgue's **Dominated Convergence Theorem**, we may pass the limit inside:
   $$\lim_{n\to\infty} \int_0^\infty f_n(x)\,dx = \int_0^\infty \frac{dx}{1+x^2} = \frac{\pi}{2}$$

### Example 2: Counting Zeros via Rouché's Theorem
**Problem:** Find the number of zeros (counted with multiplicity) of $P(z) = z^5 + 4z^2 + 1$ in the annulus $1 < |z| < 2$.

**Solution:**
1. On $|z|=1$: compare $f(z) = 4z^2$ and $g(z) = z^5 + 1$. Then $|g(z)| \le |z|^5 + 1 = 2 < 4 = |f(z)|$. By Rouché's theorem, $P$ has the same number of zeros as $4z^2$ inside $|z|<1$, namely **2 zeros**.
2. On $|z|=2$: compare $f(z) = z^5$ and $g(z) = 4z^2 + 1$. Then $|g(z)| \le 4(4)+1 = 17 < 32 = |f(z)|$. Hence $P$ has **5 zeros** inside $|z|<2$.
3. On $|z|=1$, $|P(z)| \ge 4 - 2 = 2 > 0$ (no zeros on the boundary). Thus the annulus $1 < |z| < 2$ contains $5 - 2 =$ **3 zeros**.

## 4. Quick Revision Summary & Practice Questions

1. Prove that if $f_n \to f$ uniformly on $[a,b]$ and each $f_n$ is continuous, then $f$ is continuous. Show why pointwise convergence fails using $f_n(x) = x^n$ on $[0,1]$.
2. State Fubini's and Tonelli's theorems, and give an explicit function on $[0,1]^2$ whose iterated integrals disagree because $f \notin L^1$.
3. Find the harmonic conjugate $v(x,y)$ of $u(x,y) = x^3 - 3xy^2 + 2y$ and write $f(z) = u + iv$ explicitly as a function of $z$.
4. Evaluate $\int_{-\infty}^{\infty} \frac{\cos x}{x^2 + 4}\,dx$ using a semicircular contour in the upper half-plane and justifying the arc integral vanishes.

## 5. References & Further Reading — Common Pitfalls & Open References

- **Assuming Cauchy–Riemann alone implies differentiability:** You *must* also check continuity of the partial derivatives (or real differentiability); $f(z) = \bar{z}^2/z$ satisfies C–R at $0$ yet is not holomorphic at $0$.
- **Missing dominating function in DCT:** Pointwise convergence is insufficient; $f_n = n\mathbf{1}_{(0,1/n)}$ converges to $0$ pointwise yet $\int f_n = 1 \neq 0$.
- **Using wrong pole order formula:** For a removable singularity or essential singularity, the pole residue formula fails—expand in a Laurent series to read the coefficient $a_{-1}$ directly.
- **Unjustified arc bounds in contour integration:** Always invoke Jordan's Lemma (for $e^{iaz}$, $a>0$) or the $ML$-inequality (when $|f(z)| = O(|z|^{-2})$) to show the arc disappears.

**Open References:**
- [Mathematics LibreTexts — Real Analysis & Measure Theory](https://math.libretexts.org/Bookshelves/Analysis)
- [Mathematics LibreTexts — Complex Analysis](https://math.libretexts.org/Bookshelves/Analysis/Complex_Analysis_-_A_Visual_and_Interactive_Introduction_(Ponce_Campuzano))
- [MIT OpenCourseWare — Real & Complex Analysis](https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/)
