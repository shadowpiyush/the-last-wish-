# Introduction to Statistical Learning

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 4, Semester 8
> - **Subject:** `DCS821` — Open Elective-II Machine Learning
> - **Unit:** Unit 1 — Introduction to Statistical Learning
> - **Topic:** Supervised/unsupervised paradigms, ERM, bias-variance tradeoff, cross-validation, evaluation metrics
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Statistical learning constructs a predictor $\hat{f}(x)$ from observed samples drawn from an unknown joint distribution $P(X, Y)$. Because the true distribution is unavailable, **Empirical Risk Minimization (ERM)** selects the hypothesis minimizing average loss on the training set. Minimizing training error alone, however, rewards memorization (**overfitting**); overly rigid models fail to capture signal (**underfitting**).

The **bias-variance decomposition** quantifies this tension for squared error at a test point $x_0$:
- **Bias²** measures systematic error caused by simplifying assumptions (high in underfit models).
- **Variance** measures sensitivity of $\hat{f}$ to random fluctuations in the training sample (high in overfit models).
- **Irreducible noise** ($\sigma^2$) sets a hard lower bound on test error.

To estimate generalization faithfully, data is partitioned via a holdout split or **$k$-fold cross-validation**, where each fold serves once as validation while the remaining $k - 1$ folds train the model.

| Problem Type | Metric | Formula / Meaning | When Preferred |
| :--- | :--- | :--- | :--- |
| Classification | Precision | $TP / (TP + FP)$ | Costly false positives (spam filter) |
| Classification | Recall | $TP / (TP + FN)$ | Costly false negatives (disease screening) |
| Classification | F1-Score | Harmonic mean of P and R | Imbalanced binary classes |
| Regression | RMSE / MAE | $\sqrt{\text{MSE}}$ vs. mean $|y-\hat{y}|$ | Outlier sensitivity vs. robustness |

```mermaid
flowchart LR
    C["Model Complexity"] --> B["Bias decreases"]
    C --> V["Variance increases"]
    B --> T["U-shaped Expected Test Error"]
    V --> T
```

---

## 2. Standard Formulas, Algorithms & Code

For $y = f(x) + \varepsilon$ with $\mathbb{E}[\varepsilon] = 0$ and $\text{Var}(\varepsilon) = \sigma^2$, expected squared test error decomposes as:

$$\mathbb{E}\big[(y_0 - \hat{f}(x_0))^2\big] = \underbrace{\big(\mathbb{E}[\hat{f}(x_0)] - f(x_0)\big)^2}_{\text{Bias}^2} + \underbrace{\text{Var}(\hat{f}(x_0))}_{\text{Variance}} + \underbrace{\sigma^2}_{\text{Irreducible Noise}}$$

Empirical risk over training set $\{(x_i, y_i)\}_{i=1}^n$ with loss $\ell$ and optional regularizer $\Omega(\theta)$:

$$\hat{R}_{\text{reg}}(\theta) = \frac{1}{n}\sum_{i=1}^n \ell\big(y_i, f_\theta(x_i)\big) + \lambda \Omega(\theta)$$

```python
import numpy as np
from sklearn.model_selection import StratifiedKFold, cross_val_score
from sklearn.linear_model import LogisticRegression
from sklearn.datasets import make_classification

X, y = make_classification(n_samples=300, n_features=10, weights=[0.8, 0.2], random_state=42)
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
scores = cross_val_score(LogisticRegression(), X, y, cv=cv, scoring="f1")
print(f"5-fold F1: {scores.mean():.3f} +/- {scores.std():.3f}")
```

---

## 3. Original Worked Examples & Practice Questions

### Solved Example 1: Imbalanced Classification Metrics
**Problem:** A diagnostic test on 1,000 patients (50 truly sick) gives `TP=40, FN=10, FP=45, TN=905`. Compute Accuracy, Precision, Recall, and F1.  
**Solution:**
- Accuracy $= (40 + 905)/1000 = \mathbf{94.5\%}$ (misleading—a trivial "always healthy" model scores $95\%$).
- Precision $= 40 / (40 + 45) \approx \mathbf{0.471}$.
- Recall $= 40 / (40 + 10) = \mathbf{0.800}$.
- F1 $= \frac{2 \times 0.471 \times 0.800}{0.471 + 0.800} \approx \mathbf{0.593}$.

### Solved Example 2: Bias-Variance Comparison
**Problem:** Two estimators predict true value $f(x_0) = 10$ across repeated samples: Model A yields `[9, 10, 11]` and Model B yields `[7, 7, 7]` (with $\sigma^2 = 0.5$). Compare expected MSE.  
**Solution:**
- Model A: mean $= 10 \implies \text{Bias}^2 = 0$; sample variance (pop.) $= \frac{1+0+1}{3} = 0.67$. Total MSE $= 0 + 0.67 + 0.5 = \mathbf{1.17}$.
- Model B: mean $= 7 \implies \text{Bias}^2 = 9$; variance $= 0$. Total MSE $= 9 + 0 + 0.5 = \mathbf{9.50}$. Model A generalizes far better.

### Practice Questions
1. Derive the bias-variance decomposition starting from $\mathbb{E}[(f(x_0) + \varepsilon - \hat{f}(x_0))^2]$.
2. Explain **data leakage** and why feature scaling must happen *inside* each CV fold rather than on the full dataset first.
3. Compare ROC-AUC and Precision-Recall AUC on a dataset with a $1\%$ positive class.
4. How does increasing the regularization parameter $\lambda$ shift bias and variance?

---

## 4. Quick Revision Summary

- Generalization gap = Test Error − Train Error; ERM alone ignores complexity control.
- Regularization trades a slight increase in bias for a larger drop in variance.
- Always use **Stratified** $k$-fold CV for imbalanced classification and never tune hyperparameters on the final test set.
- **Common exam pitfalls:** Reporting raw accuracy on skewed classes; using arithmetic instead of harmonic mean for F1; fitting scalers/imputers before train-test splitting.

---

## 5. References & Further Reading

- [scikit-learn Documentation — Cross-Validation & Metrics](https://scikit-learn.org)
- [MIT OpenCourseWare — Introduction to Machine Learning](https://ocw.mit.edu)
- [Stanford CS229 — Machine Learning Course Notes](https://web.stanford.edu)
