# Unsupervised Learning and Dimensionality Reduction

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 4, Semester 8
> - **Subject:** `DCS821` — Open Elective-II Machine Learning
> - **Unit:** Unit 5 — Unsupervised Learning and Dimensionality Reduction
> - **Topic:** K-means, elbow/silhouette, hierarchical clustering, linkage criteria, PCA, variance explained
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Unsupervised learning discovers hidden structure in unlabeled inputs $\{x_i\}_{i=1}^n$. **Clustering** groups similar observations together:
- **K-means** alternates between assigning each point to its nearest centroid and recomputing centroids as cluster means. It assumes roughly spherical, equal-variance clusters and converges to a local minimum of Within-Cluster Sum of Squares (WCSS). **K-means++** improves initialization by spreading initial centroids apart.
- **Agglomerative hierarchical clustering** builds a nested **dendrogram** bottom-up by merging the two closest clusters using a linkage rule (**single**: min distance, prone to chaining; **complete**: max distance, compact spheres; **average**; or **Ward**: min variance increase).

**Principal Component Analysis (PCA)** projects centered high-dimensional data linearly onto orthogonal axes (**principal components**) that capture maximum variance. Retaining the top $k$ eigenvectors reduces dimension from $d$ to $k$ while minimizing mean squared reconstruction error.

| Method | Output | Needs $K$ upfront? | Handles non-spherical shapes? | Main Strength |
| :--- | :--- | :--- | :--- | :--- |
| K-means | Hard partition | Yes | Poorly | Fast, $O(nKdT)$ |
| Hierarchical | Dendrogram | No (cut later) | Single linkage helps | Multi-scale hierarchy |
| PCA | Orthogonal basis | Choose $k$ | Linear only | Variance retention, denoising |

```mermaid
flowchart LR
    X["Data X (centered)"] --> C["Covariance Σ = (1/(n-1)) X^T X"]
    C --> E["Eigendecompose Σ v = λ v"]
    E --> P["Project Z = X V_k"]
```

---

## 2. Standard Formulas, Algorithms & Code

**K-means** minimizes distortion (inertia):

$$J = \sum_{j=1}^K \sum_{x_i \in C_j} \|x_i - \mu_j\|_2^2$$

**PCA** finds unit eigenvectors $v_1, \dots, v_k$ of sample covariance $\Sigma = \frac{1}{n-1}\tilde{X}^\top \tilde{X}$ (where $\tilde{X}$ is mean-centered), ordered by eigenvalues $\lambda_1 \ge \dots \ge \lambda_d \ge 0$. **Explained variance ratio** of the top $k$ components is:

$$\text{EVR}(k) = \frac{\sum_{j=1}^k \lambda_j}{\sum_{j=1}^d \lambda_j}$$

```python
import numpy as np

def pca(X, k):
    X_c = X - X.mean(axis=0)
    cov = (X_c.T @ X_c) / (len(X_c) - 1)
    eigvals, eigvecs = np.linalg.eigh(cov)
    idx = np.argsort(eigvals)[::-1]
    eigvals, eigvecs = eigvals[idx], eigvecs[:, idx]
    V_k = eigvecs[:, :k]
    return X_c @ V_k, eigvals[:k].sum() / eigvals.sum()
```

---

## 3. Original Worked Examples & Practice Questions

### Solved Example 1: One Iteration of 1D K-means
**Problem:** Cluster `[1, 2, 4, 8, 9]` into $K = 2$ with initial centroids $\mu_1 = 1, \mu_2 = 4$.  
**Solution:**
- **Assign:** `1` (dist 0 vs 3)→$C_1$; `2` (1 vs 2)→$C_1$; `4` (3 vs 0)→$C_2$; `8` (7 vs 4)→$C_2$; `9` (8 vs 5)→$C_2$.
- **Update:** $\mu_1 = (1+2)/2 = \mathbf{1.5}$; $\mu_2 = (4+8+9)/3 = \mathbf{7.0}$.
- **Re-assign:** `4` is now closer to `1.5` (dist 2.5) than `7.0` (dist 3.0) → moves to $C_1$!
- **Final centroids:** $\mu_1 = (1+2+4)/3 = \mathbf{2.33}$, $\mu_2 = (8+9)/2 = \mathbf{8.5}$.

### Solved Example 2: Choosing Components in PCA
**Problem:** A 4D covariance matrix has eigenvalues `5.0, 2.2, 0.5, 0.3`. How many principal components retain at least $90\%$ variance?  
**Solution:** Total variance $= 5.0 + 2.2 + 0.5 + 0.3 = 8.0$.  
- $k = 1$: $5.0/8.0 = 62.5\%$.
- $k = 2$: $(5.0 + 2.2)/8.0 = 7.2/8.0 = \mathbf{90.0\%}$.
So **$k = 2$** components suffice.

### Practice Questions
1. Show that minimizing MSE reconstruction error $\|\tilde{X} - \tilde{X}V_k V_k^\top\|_F^2$ is equivalent to maximizing projected variance.
2. Calculate the silhouette score of a point with mean intra-cluster distance $a = 1.5$ and nearest-other-cluster distance $b = 4.5$.
3. Contrast single, complete, and average linkage distances between clusters `{(0,0), (1,0)}` and `{(4,0), (6,0)}`.
4. Explain why PCA is sensitive to unscaled features (e.g., income in dollars vs. age in years) and why SVD is preferred numerically over forming $X^\top X$.

---

## 4. Quick Revision Summary

- **K-means** monotonically decreases $J$, works best on standardized spherical data, and uses elbow/silhouette heuristics to pick $K$.
- **Hierarchical clustering** produces a dendrogram requiring $O(n^2)$ memory; cutting at height $h$ yields flat clusters.
- **PCA** requires **mean-centering** (and scaling when units differ); principal components are orthogonal eigenvectors of the covariance matrix.
- **Common exam pitfalls:** Forgetting to center data before PCA; assuming K-means always finds the global minimum; applying PCA directly to non-linear manifolds where kernel PCA or t-SNE/UMAP may be needed.

---

## 5. References & Further Reading

- [scikit-learn Documentation — Clustering & PCA](https://scikit-learn.org)
- [MIT OpenCourseWare — Unsupervised Learning & Dimensionality Reduction](https://ocw.mit.edu)
- [Stanford CS229 — K-means & PCA Notes](https://web.stanford.edu)
