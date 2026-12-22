# Linear and Logistic Regression Models

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 4, Semester 8
> - **Subject:** `DCS821` — Open Elective-II Machine Learning
> - **Unit:** Unit 2 — Linear and Logistic Regression Models
> - **Topic:** OLS normal equations, gradient descent, Ridge/Lasso regularization, logistic sigmoid, binary cross-entropy
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

**Linear regression** models a continuous target as an affine combination of features: $\hat{y} = w^\top x + b$. Under Gaussian noise assumptions, Ordinary Least Squares (OLS) equals Maximum Likelihood Estimation (MLE). When features are collinear or $p > n$, $X^\top X$ becomes singular or ill-conditioned, motivating **Ridge ($L_2$)** regularization (which shrinks weights smoothly) or **Lasso ($L_1$)** regularization (which produces exact zeros for embedded feature selection).

**Logistic regression** adapts the linear predictor for binary classification by passing $z = w^\top x + b$ through the **sigmoid** function $\sigma(z) \in (0, 1)$, interpreted as $P(y=1 \mid x)$. It produces a **linear decision boundary** at $w^\top x + b = 0$. Because squared error paired with a sigmoid is non-convex, logistic regression minimizes **binary cross-entropy** (negative log-likelihood), which is convex and optimized via gradient descent or Newton/L-BFGS updates.

| Model | Target | Link / Activation | Loss Function | Closed-Form? |
| :--- | :--- | :--- | :--- | :--- |
| OLS Linear | Continuous | Identity | MSE | Yes |
| Ridge ($L_2$) | Continuous | Identity | MSE $+ \lambda\|w\|_2^2$ | Yes |
| Lasso ($L_1$) | Continuous | Identity | MSE $+ \lambda\|w\|_1$ | No (subgradient/coord.) |
| Logistic | Binary $\{0,1\}$ | Sigmoid $\sigma(z)$ | Cross-Entropy | No (iterative) |

```mermaid
flowchart LR
    X["Input x"] --> L["Linear z = w^T x + b"]
    L --> S["Sigmoid σ(z)"]
    S --> P["Probability p̂ ∈ (0,1)"]
    P --> T{"p̂ ≥ 0.5 ?"}
    T -- "Yes" --> C1["Class 1"]
    T -- "No" --> C0["Class 0"]
```

---

## 2. Standard Formulas, Algorithms & Code

Normal equations for OLS and Ridge (with bias unpenalized or column of 1s absorbed):

$$\hat{w}_{\text{OLS}} = (X^\top X)^{-1} X^\top y, \qquad \hat{w}_{\text{Ridge}} = (X^\top X + \lambda I)^{-1} X^\top y$$

Logistic sigmoid, binary cross-entropy loss, and remarkably clean gradient:

$$\sigma(z) = \frac{1}{1 + e^{-z}}, \qquad \mathcal{L}(w) = -\frac{1}{n}\sum_{i=1}^n \Big[y_i \log \hat{p}_i + (1-y_i)\log(1-\hat{p}_i)\Big]$$

$$\nabla_w \mathcal{L} = \frac{1}{n} X^\top (\hat{p} - y), \qquad w \leftarrow w - \eta \nabla_w \mathcal{L}$$

```python
import numpy as np

def fit_logistic(X, y, lr=0.1, steps=500):
    n, d = X.shape
    w, b = np.zeros(d), 0.0
    for _ in range(steps):
        z = X @ w + b
        p = 1.0 / (1.0 + np.exp(-np.clip(z, -30, 30)))
        err = p - y
        w -= lr * (X.T @ err) / n
        b -= lr * err.mean()
    return w, b
```

---

## 3. Original Worked Examples & Practice Questions

### Solved Example 1: Simple OLS by Hand
**Problem:** Fit $\hat{y} = b + wx$ to points `(1, 2), (2, 3), (3, 5)`.  
**Solution:** Means: $\bar{x} = 2$, $\bar{y} = \frac{10}{3}$.  
Slope: $w = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sum (x_i - \bar{x})^2} = \frac{(-1)(-\frac{4}{3}) + (0)(-\frac{1}{3}) + (1)(\frac{5}{3})}{1 + 0 + 1} = \frac{3}{2} = \mathbf{1.5}$.  
Intercept: $b = \bar{y} - w\bar{x} = \frac{10}{3} - 3 = \mathbf{0.333}$. Prediction at $x = 4$: $6.333$.

### Solved Example 2: Logistic Probability & Odds
**Problem:** A logistic model gives $z = w^\top x + b = \ln(3)$. Find $P(y=1\mid x)$, log-odds, and cross-entropy loss if true label $y = 1$.  
**Solution:** $\sigma(\ln 3) = \frac{1}{1 + e^{-\ln 3}} = \frac{1}{1 + 1/3} = \mathbf{0.75}$. Odds $= 0.75 / 0.25 = 3$, so log-odds $= \ln 3$. Loss $= -\ln(0.75) \approx \mathbf{0.288}$.

### Practice Questions
1. Show that the derivative of the sigmoid satisfies $\sigma'(z) = \sigma(z)(1 - \sigma(z))$.
2. Geometrically explain why the $L_1$ constraint diamond induces sparsity whereas the $L_2$ sphere typically does not.
3. Compute one batch gradient descent step for logistic regression given `w = [0, 0], b = 0, lr = 0.5`, `(x=[1,2], y=1)`, `(x=[-1,0], y=0)`.
4. Why does adding $\lambda I$ in Ridge guarantee invertibility even when $X$ is rank-deficient?

---

## 4. Quick Revision Summary

- Linear regression uses identity link + MSE; logistic regression uses sigmoid + cross-entropy (log-loss).
- **Ridge ($L_2$)** shrinks correlated weights jointly and has a closed-form solution; **Lasso ($L_1$)** performs sparse feature selection.
- Always standardize features before applying Ridge, Lasso, or gradient descent so penalties and step sizes treat features equitably.
- **Common exam pitfalls:** Calling logistic regression "non-linear" in its decision boundary (the boundary $w^\top x + b = 0$ is linear); applying $L_1/L_2$ penalty to the intercept $b$; forgetting feature scaling before regularization.

---

## 5. References & Further Reading

- [Dive into Deep Learning — Linear Neural Networks & Softmax](https://d2l.ai)
- [scikit-learn Documentation — Linear Models](https://scikit-learn.org)
- [Stanford CS229 — Linear and Logistic Regression Notes](https://web.stanford.edu)
