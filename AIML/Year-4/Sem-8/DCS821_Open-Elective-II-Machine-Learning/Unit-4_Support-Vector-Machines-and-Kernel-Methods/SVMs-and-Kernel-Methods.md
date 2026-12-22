# Support Vector Machines and Kernel Methods

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 4, Semester 8
> - **Subject:** `DCS821` — Open Elective-II Machine Learning
> - **Unit:** Unit 4 — Support Vector Machines and Kernel Methods
> - **Topic:** Maximum-margin hyperplanes, hard/soft margin, primal-dual formulation, KKT conditions, kernel trick (RBF, poly)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A **Support Vector Machine (SVM)** seeks the separating hyperplane $w^\top x + b = 0$ that maximizes the **geometric margin**—the distance to the closest training examples of either class. Those critical boundary points are the **support vectors**; moving or removing any non-support vector leaves the learned boundary unchanged.

Real datasets are rarely perfectly separable. **Soft-margin SVMs** introduce slack variables $\xi_i \ge 0$ and a penalty constant $C > 0$: large $C$ strictly penalizes margin violations (lower bias, higher variance), while small $C$ tolerates violations for a wider, smoother margin.

When data is not linearly separable in input space, the **kernel trick** maps points implicitly into a higher-dimensional feature space via $\phi(x)$ without ever computing $\phi(x)$ explicitly. Because the dual optimization depends solely on inner products $\langle \phi(x_i), \phi(x_j) \rangle$, any valid positive semi-definite (Mercer) kernel function $K(x_i, x_j)$ can replace the dot product directly.

| Kernel | Formula | Geometry / Behavior | Key Hyperparameters |
| :--- | :--- | :--- | :--- |
| Linear | $x^\top z$ | Flat hyperplane | $C$ |
| Polynomial | $(\gamma x^\top z + r)^d$ | Degree-$d$ feature interactions | $C, d, \gamma, r$ |
| RBF (Gaussian) | $\exp(-\gamma \|x - z\|_2^2)$ | Infinite-dim smooth localized boundary | $C, \gamma$ |

```mermaid
flowchart LR
    I["Non-linear Input Space"] -- "Kernel K(x,z) = ⟨φ(x), φ(z)⟩" --> F["High-Dim Feature Space"]
    F --> H["Max-Margin Linear Hyperplane"]
```

---

## 2. Standard Formulas, Algorithms & Code

With labels $y_i \in \{-1, +1\}$, geometric margin equals $2 / \|w\|_2$. The soft-margin primal problem (equivalent to regularized **hinge loss**) is:

$$\min_{w, b, \xi} \frac{1}{2}\|w\|_2^2 + C \sum_{i=1}^n \xi_i \quad \text{s.t. } y_i(w^\top x_i + b) \ge 1 - \xi_i,\; \xi_i \ge 0$$

The Lagrangian dual depends only on pairwise kernels and enforces KKT complementarity ($\alpha_i > 0$ only for support vectors):

$$\max_{\alpha} \sum_{i=1}^n \alpha_i - \frac{1}{2}\sum_{i,j} \alpha_i \alpha_j y_i y_j K(x_i, x_j) \quad \text{s.t. } 0 \le \alpha_i \le C,\; \sum_{i=1}^n \alpha_i y_i = 0$$

```python
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
from sklearn.datasets import make_moons

X, y = make_moons(n_samples=200, noise=0.15, random_state=0)
clf = make_pipeline(StandardScaler(), SVC(kernel="rbf", C=1.0, gamma="scale"))
clf.fit(X, y)
print("Support vectors per class:", clf.named_steps["svc"].n_support_)
```

---

## 3. Original Worked Examples & Practice Questions

### Solved Example 1: Margin Width and Support Vectors
**Problem:** A linear SVM learns $w = [3, 4]^\top$, $b = -5$. Find the total margin width and classify $x_1 = [2, 1]^\top$, $x_2 = [1, 1]^\top$.  
**Solution:** $\|w\|_2 = \sqrt{3^2 + 4^2} = 5$.  
- Margin width $= \frac{2}{\|w\|_2} = \frac{2}{5} = \mathbf{0.4}$ (half-margin $= 0.2$).
- For $x_1$: $w^\top x_1 + b = 6 + 4 - 5 = +5 > 1 \implies$ Class `+1`, strictly outside the margin (not a support vector).
- For $x_2$: $w^\top x_2 + b = 3 + 4 - 5 = +2 > 1 \implies$ Class `+1`, distance $= 2/5 = 0.4$ from hyperplane.

### Solved Example 2: Expanding a Polynomial Kernel
**Problem:** Show that $K(x, z) = (x^\top z)^2$ for $x, z \in \mathbb{R}^2$ equals an explicit dot product $\langle \phi(x), \phi(z) \rangle$.  
**Solution:** $(x_1 z_1 + x_2 z_2)^2 = x_1^2 z_1^2 + 2 x_1 x_2 z_1 z_2 + x_2^2 z_2^2$. Defining $\phi(x) = [x_1^2,\; \sqrt{2}\,x_1 x_2,\; x_2^2]^\top$ gives $\langle \phi(x), \phi(z) \rangle = K(x, z)$.

### Practice Questions
1. Verify how varying RBF parameter $\gamma$ from $0.01$ to $100$ impacts overfitting/underfitting.
2. Express the soft-margin SVM objective purely as an unconstrained minimization using hinge loss $\max(0, 1 - y_i f(x_i))$.
3. Explain the three KKT cases for a soft-margin SVM: $\alpha_i = 0$, $0 < \alpha_i < C$, and $\alpha_i = C$.
4. Why is feature standardization mandatory before training an RBF-kernel SVM?

---

## 4. Quick Revision Summary

- SVMs maximize margin $2/\|w\|_2$ → convex quadratic program with a unique global optimum.
- Only **support vectors** ($\alpha_i > 0$) influence the decision boundary; $C$ controls tolerance to margin violations.
- Kernel trick evaluates inner products in high/infinite dimensions cheaply; valid kernels must be symmetric positive semi-definite (Mercer's theorem).
- **Common exam pitfalls:** Inverting the effect of $C$ (higher $C$ = stricter fit, smaller margin, higher variance); forgetting labels must be $\{-1, +1\}$ rather than $\{0, 1\}$ in the margin constraint; skipping feature scaling with RBF/poly kernels.

---

## 5. References & Further Reading

- [scikit-learn Documentation — Support Vector Machines](https://scikit-learn.org)
- [Stanford CS229 — Support Vector Machines & Kernels](https://web.stanford.edu)
- [MIT OpenCourseWare — Machine Learning (SVMs)](https://ocw.mit.edu)
