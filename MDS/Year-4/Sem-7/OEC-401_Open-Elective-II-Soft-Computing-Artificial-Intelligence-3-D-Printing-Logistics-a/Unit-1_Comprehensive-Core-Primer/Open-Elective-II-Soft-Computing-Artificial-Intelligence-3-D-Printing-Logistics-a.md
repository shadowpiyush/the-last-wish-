# Principles of Data Science, Big Data, Data Mining & Multivariate Analysis

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 4, Semester 7
> - **Subject:** `OEC-401` — Open Elective-II (Soft Computing / Artificial Intelligence / 3-D Printing / Logistics & Supply Chain Management)
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Principles of Data Science, Big Data, Data Mining & Multivariate Analysis (R & SQL)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Conceptual Map

Courses `NMA-311/314/316/414` turn statistical theory into scalable analytical workflows: wrangling relational tables in SQL, modeling multivariate dependence in R (PCA, LDA, clustering, MANOVA), extracting association rules and classification boundaries in data mining, and executing distributed MapReduce/Spark pipelines for datasets that exceed single-machine RAM.

```mermaid
flowchart TD
    A["Data Ingestion & Cleaning (SQL + R tidyverse)"] --> B["Exploratory & Multivariate Analysis: PCA, FA, LDA"]
    B --> C["Data Mining: Apriori, k-Means, Trees & Ensembles"]
    C --> D["Model Evaluation: Cross-Validation, ROC-AUC & Bias-Variance"]
    A --> E["Big Data Architecture: HDFS, MapReduce & Spark"]
    E --> D
```

| Course Focus | Core Algorithms / Syntax | Exam Deliverable |
|---|---|---|
| **Data Wrangling (SQL/R)** | Joins, window functions, `GROUP BY`/`HAVING`, `dplyr` pipes | Translating business queries into single-pass SQL/R |
| **Multivariate (`NMA-314/414`)** | Covariance/correlation eigen-decomposition, Mahalanobis distance | Scree plot variance %, Hotelling's $T^2$, PCA vs FA |
| **Data Mining (`NMA-316`)** | Apriori (support/confidence/lift), k-means, decision trees | Finding frequent itemsets, computing Gini/entropy split |
| **Big Data (`NMA-311`)** | MapReduce shuffle/sort, Spark RDD/DataFrames, CAP theorem | Designing `(key, value)` map/reduce pairs, Bloom filters |

## 2. Key Theorems, Governing Equations & Reference Tables

### PCA & Mahalanobis Distance
Given centered data matrix $X \in \mathbb{R}^{n\times p}$ with sample covariance $\Sigma = \frac{1}{n-1}X^\top X$ and eigenpairs $(\lambda_j, \mathbf{v}_j)$ sorted $\lambda_1 \ge \dots \ge \lambda_p$, the proportion of variance explained by the first $k$ principal components is:

$$\text{PVE}_k = \frac{\sum_{j=1}^k \lambda_j}{\sum_{j=1}^p \lambda_j}$$

Mahalanobis distance accounts for feature correlation: $D_M(\mathbf{x}, \boldsymbol{\mu}) = \sqrt{(\mathbf{x}-\boldsymbol{\mu})^\top \Sigma^{-1}(\mathbf{x}-\boldsymbol{\mu})}$.

### Association Rule Mining Metrics (Rule $A \Rightarrow B$)

$$\operatorname{Support}(A\Rightarrow B) = P(A\cap B), \qquad \operatorname{Confidence}(A\Rightarrow B) = \frac{P(A\cap B)}{P(A)}, \qquad \operatorname{Lift}(A\Rightarrow B) = \frac{P(A\cap B)}{P(A)P(B)}$$

Lift $> 1$ indicates positive co-occurrence beyond independence; Lift $= 1$ means independent.

### Decision Tree Impurity & Bias–Variance Tradeoff

| Criterion | Formula (Class Proportions $p_c$) | Use Case |
|---|---|---|
| **Gini Impurity** | $G = 1 - \sum_c p_c^2$ | CART default (fast, no logs) |
| **Shannon Entropy** | $H = -\sum_c p_c \log_2 p_c$ | ID3 / C4.5 information gain |
| **Bias–Variance** | $\mathbb{E}[(y - \hat{f})^2] = \text{Bias}^2 + \operatorname{Var} + \sigma^2$ | Diagnosing underfit vs overfit |

### SQL Window Function Pattern
```sql
SELECT dept, emp_id, salary,
       DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rnk
FROM employees;
```

## 3. Original Worked Examples

### Example 1: PCA Variance Explained & Dimensionality Choice
**Problem:** A $3\times 3$ correlation matrix $R$ of standardized exam scores has eigenvalues $\lambda_1 = 2.10$, $\lambda_2 = 0.65$, $\lambda_3 = 0.25$. How many PCs should be retained for `>= 90%` variance, and why use $R$ instead of $\Sigma$?

**Solution:**
1. Since $R$ has unit diagonal, $\operatorname{tr}(R) = 3$ (sanity check: $2.10 + 0.65 + 0.25 = 3.00$).
2. Cumulative PVE:
   - PC1 alone: $2.10/3.00 = 70.0\%$.
   - PC1 + PC2: $(2.10+0.65)/3.00 = 91.7\% \ge 90\%$.
   Retain **2 principal components**.
3. Use the correlation matrix $R$ whenever variables carry incompatible units or vastly different variances; otherwise high-scale variables dominate PC1 purely due to measurement units.

### Example 2: Computing Support, Confidence, and Lift
**Problem:** Across `1,000` transactions, `Milk` appears in `400`, `Bread` in `300`, and both together in `200`. Evaluate the rule `Milk => Bread`.

**Solution:**
1. $\operatorname{Support} = 200/1000 = 0.20$ (`20%`).
2. $\operatorname{Confidence} = 200/400 = 0.50$ (`50%`).
3. $\operatorname{Lift} = \frac{0.20}{0.40 \times 0.30} = \frac{0.20}{0.12} \approx 1.67 > 1$.
   Although confidence is only 50%, a lift of `1.67` confirms customers buying milk are `67%` more likely to buy bread than the baseline population.

## 4. Quick Revision Summary & Practice Questions

1. Write an R snippet using `prcomp(..., scale. = TRUE)` and `dplyr` to compute PC scores, and explain the mathematical distinction between **PCA** and **Factor Analysis (FA)**.
2. Write a SQL query using `LEFT JOIN` and `HAVING` to list customers who placed at least 3 orders in 2026 totaling more than `5,000`, without dropping tied rankings.
3. Explain the **Apriori downward-closure property**: why can an itemset containing an infrequent subset never be frequent, and how does this prune the search lattice?
4. Design a MapReduce `map()` and `reduce()` specification to compute the exact inverted index (word $\to$ sorted unique document IDs) across a corpus of terabyte-scale text files.

## 5. References & Further Reading — Common Pitfalls & Open References

- **Data leakage during preprocessing:** Always fit scalers, imputers, and PCA projections strictly on the **training fold** inside cross-validation—never on the full dataset before splitting.
- **High confidence without lift:** If `Bread` appears in 90% of all baskets, `X => Bread` has high confidence automatically; always report **lift** to prove genuine association.
- **SQL `WHERE` vs `HAVING`:** `WHERE` filters raw rows before aggregation; `HAVING` filters grouped aggregates after `GROUP BY`. Putting `COUNT(*)` inside `WHERE` raises a syntax error.
- **Accuracy paradox on imbalanced data:** On 99% negative classes, a trivial predictor scores 99% accuracy; report **precision, recall, F1, and PR-AUC** instead.

**Open References:**
- [OpenStax — Principles of Data Science](https://openstax.org/details/books/principles-data-science)
- [MIT OpenCourseWare — Introduction to Computational Thinking & Data Science](https://ocw.mit.edu/courses/6-0002-introduction-to-computational-thinking-and-data-science-fall-2016/)
- [NPTEL — Big Data Computing & Multivariate Analysis](https://nptel.ac.in/)
