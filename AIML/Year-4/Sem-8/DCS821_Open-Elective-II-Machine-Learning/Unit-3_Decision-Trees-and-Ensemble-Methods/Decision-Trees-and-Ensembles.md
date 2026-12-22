# Decision Trees and Ensemble Methods

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 4, Semester 8
> - **Subject:** `DCS821` — Open Elective-II Machine Learning
> - **Unit:** Unit 3 — Decision Trees and Ensemble Methods
> - **Topic:** ID3/C4.5/CART, entropy, information gain, Gini impurity, bagging, Random Forests, AdaBoost, Gradient Boosting
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A **decision tree** partitions feature space recursively using axis-aligned threshold or categorical splits. Algorithms differ by impurity metric and branching factor: **ID3** chooses multiway splits maximizing **Information Gain** (entropy reduction); **C4.5** normalizes by split info (**Gain Ratio**) to avoid favoring high-cardinality attributes; **CART** builds strictly binary trees using **Gini impurity** for classification or variance reduction for regression.

Single deep trees have low bias but **high variance**. Ensembles combine weak or unstable learners to sharpen generalization:
- **Bagging / Random Forest:** Trains deep trees in parallel on bootstrap samples; Random Forest also samples a random feature subset ($m \approx \sqrt{d}$) at each split to decorrelate trees, primarily reducing **variance**.
- **Boosting (AdaBoost / Gradient Boosting):** Trains shallow trees *sequentially*. AdaBoost reweights misclassified points; Gradient Boosting fits each new tree to the negative gradient (pseudo-residuals) of the loss, primarily reducing **bias**.

| Method | Training Style | Base Trees | Primary Effect | Key Hyperparameter |
| :--- | :--- | :--- | :--- | :--- |
| CART | Single | Deep (pruned) | Interpretable non-linear | `max_depth`, `ccp_alpha` |
| Random Forest | Parallel (Bagging) | Deep, decorrelated | Cuts variance | `n_estimators`, `max_features` |
| AdaBoost | Sequential | Stumps (depth 1) | Cuts bias | `n_estimators`, `learning_rate` |
| Gradient Boosting | Sequential | Shallow (depth 3–6) | Cuts bias | `learning_rate`, `max_depth` |

```mermaid
flowchart TD
    D["Dataset"] --> B1["Bootstrap 1 + Random Features"] --> T1["Tree 1"]
    D --> B2["Bootstrap 2 + Random Features"] --> T2["Tree 2"]
    D --> B3["Bootstrap 3 + Random Features"] --> T3["Tree 3"]
    T1 --> A["Majority Vote / Mean"]
    T2 --> A
    T3 --> A
```

---

## 2. Standard Formulas, Algorithms & Code

For class proportions $p_1, \dots, p_K$ at node $S$, Entropy, Gini impurity, and Information Gain on attribute $A$ are:

$$H(S) = -\sum_{k=1}^K p_k \log_2 p_k, \qquad G(S) = 1 - \sum_{k=1}^K p_k^2, \qquad IG(S, A) = H(S) - \sum_{v} \frac{|S_v|}{|S|} H(S_v)$$

In **AdaBoost**, given weighted error $\varepsilon_t = \sum_i w_i \mathbb{I}[h_t(x_i) \ne y_i]$:

$$\alpha_t = \frac{1}{2}\ln\left(\frac{1 - \varepsilon_t}{\varepsilon_t}\right), \qquad w_i \leftarrow w_i \exp\big(-\alpha_t y_i h_t(x_i)\big) \text{ (normalized)}$$

```python
import numpy as np

def gini(y):
    _, counts = np.unique(y, return_counts=True)
    p = counts / len(y)
    return 1.0 - np.sum(p ** 2)

def weighted_gini(left_y, right_y):
    n = len(left_y) + len(right_y)
    return (len(left_y) / n) * gini(left_y) + (len(right_y) / n) * gini(right_y)
```

---

## 3. Original Worked Examples & Practice Questions

### Solved Example 1: Information Gain Computation
**Problem:** A root node has 6 positive and 4 negative examples. Splitting on feature `F` yields Left (`5+, 1-`) and Right (`1+, 3-`). Compute $IG(S, F)$.  
**Solution:**
- Root: $H(S) = -0.6\log_2(0.6) - 0.4\log_2(0.4) \approx 0.971$.
- Left ($6/10$): $H(L) = -\frac{5}{6}\log_2\frac{5}{6} - \frac{1}{6}\log_2\frac{1}{6} \approx 0.650$.
- Right ($4/10$): $H(R) = -\frac{1}{4}\log_2\frac{1}{4} - \frac{3}{4}\log_2\frac{3}{4} \approx 0.811$.
- Weighted child entropy: $0.6(0.650) + 0.4(0.811) = 0.714$.
- $IG(S, F) = 0.971 - 0.714 = \mathbf{0.257}$ bits.

### Solved Example 2: AdaBoost Stump Weight Update
**Problem:** A weak stump has weighted error $\varepsilon_1 = 0.2$ on 5 uniformly weighted points ($w_i = 0.2$). Find $\alpha_1$ and the new weights (before normalization) of a misclassified and a correct point.  
**Solution:** $\alpha_1 = \frac{1}{2}\ln\frac{0.8}{0.2} = \frac{1}{2}\ln 4 = \ln 2 \approx \mathbf{0.693}$.  
Misclassified ($y h = -1$): $0.2 \cdot e^{+\ln 2} = \mathbf{0.4}$. Correct ($y h = +1$): $0.2 \cdot e^{-\ln 2} = \mathbf{0.1}$. Misclassified points become $4\times$ more influential than correct ones.

### Practice Questions
1. Recompute the split in Solved Example 1 using Gini impurity instead of entropy.
2. Why does a bootstrap sample leave out roughly $e^{-1} \approx 36.8\%$ of examples (used for **out-of-bag** validation)?
3. Compare cost-complexity pruning (post-pruning) with `max_depth` limiting (pre-pruning).
4. Explain why Gradient Boosting on squared error fits each new tree directly to ordinary residuals $y_i - \hat{y}_i$.

---

## 4. Quick Revision Summary

- Entropy peaks at $\log_2 K$ for uniform classes; Gini peaks at $1 - 1/K$ and avoids expensive logarithms.
- Random Forest = Bagging + random feature subset per split → strong **variance** reduction.
- Boosting = sequential residual/error focusing → strong **bias** reduction (can overfit if `n_estimators` is too high without shrinkage).
- **Common exam pitfalls:** Saying trees require feature scaling (monotonic splits are scale-invariant); thinking Information Gain penalizes attributes with many unique IDs (Gain Ratio fixes that); confusing bagging's parallel variance drop with boosting's sequential bias drop.

---

## 5. References & Further Reading

- [scikit-learn Documentation — Decision Trees & Ensembles](https://scikit-learn.org)
- [MIT OpenCourseWare — Machine Learning (Trees & Boosting)](https://ocw.mit.edu)
- [Stanford CS229 — Tree-Based Methods](https://web.stanford.edu)
