# Neural Network Foundations and Backpropagation

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 3, Semester 6
> - **Subject:** `DCS601` — Deep Learning
> - **Unit:** Unit 1 — Neural Network Foundations and Backpropagation
> - **Topic:** Perceptrons, MLPs, activations, chain-rule backprop, vanishing gradients, optimizers (SGD, Adam)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A single **perceptron** computes a linear threshold, which cannot solve non-linearly separable tasks like XOR. Stacking layers of artificial neurons with **non-linear activation functions** forms a **Multilayer Perceptron (MLP)** capable of approximating arbitrary continuous functions on compact sets (Universal Approximation Theorem). Without non-linearities, composing multiple linear layers collapses into a single linear transformation.

Training minimizes a differentiable loss $\mathcal{L}(\theta)$ via **backpropagation**—reverse-mode automatic differentiation that applies the calculus chain rule from output to input, reusing intermediate upstream gradients to compute every parameter's partial derivative in a single backward pass.

| Activation | Formula | Range | Pros | Key Drawback |
| :--- | :--- | :--- | :--- | :--- |
| Sigmoid | $1/(1+e^{-z})$ | $(0, 1)$ | Smooth probability output | Saturates; not zero-centered |
| $\tanh$ | $\frac{e^z - e^{-z}}{e^z + e^{-z}}$ | $(-1, 1)$ | Zero-centered | Saturates for large $|z|$ |
| ReLU | $\max(0, z)$ | $[0, \infty)$ | Sparse, avoids positive saturation | "Dying ReLU" for $z < 0$ |
| GELU | $z \cdot \Phi(z)$ | $(-0.17, \infty)$ | Smooth gating (Transformers) | Slightly higher compute |

```mermaid
flowchart LR
    X["Input x"] --> Z["z = Wx + b"]
    Z --> A["a = σ(z)"]
    A --> L["Loss L(a, y)"]
    L -. "∂L/∂a" .-> A
    A -. "∂L/∂z = ∂L/∂a · σ'(z)" .-> Z
    Z -. "∂L/∂W = (∂L/∂z) x^T" .-> W["Update W"]
```

---

## 2. Standard Formulas, Algorithms & Code

For layer $\ell$ with pre-activation $z^{[\ell]} = W^{[\ell]} a^{[\ell-1]} + b^{[\ell]}$ and error signal $\delta^{[\ell]} = \partial \mathcal{L} / \partial z^{[\ell]}$:

$$\delta^{[\ell]} = \Big((W^{[\ell+1]})^\top \delta^{[\ell+1]}\Big) \odot g'\!\left(z^{[\ell]}\right)$$

$$\frac{\partial \mathcal{L}}{\partial W^{[\ell]}} = \delta^{[\ell]} (a^{[\ell-1]})^\top, \qquad \frac{\partial \mathcal{L}}{\partial b^{[\ell]}} = \delta^{[\ell]}$$

**Adam** maintains exponential moving averages of gradients ($m_t$) and squared gradients ($v_t$) with bias correction:

$$\hat{m}_t = \frac{m_t}{1 - \beta_1^t}, \qquad \hat{v}_t = \frac{v_t}{1 - \beta_2^t}, \qquad \theta_t = \theta_{t-1} - \eta \frac{\hat{m}_t}{\sqrt{\hat{v}_t} + \epsilon}$$

```python
import torch
import torch.nn as nn

model = nn.Sequential(nn.Linear(4, 16), nn.ReLU(), nn.Linear(16, 2))
opt = torch.optim.Adam(model.parameters(), lr=1e-3)
loss_fn = nn.CrossEntropyLoss()

x = torch.randn(8, 4)
y = torch.randint(0, 2, (8,))
opt.zero_grad()
loss = loss_fn(model(x), y)
loss.backward()   # computes all dL/dtheta via autograd
opt.step()        # updates weights
```

---

## 3. Original Worked Examples & Practice Questions

### Solved Example 1: One-Neuron Backpropagation Step
**Problem:** A neuron computes $z = wx + b$, $\hat{y} = z$ (identity), with loss $\mathcal{L} = \frac{1}{2}(\hat{y} - y)^2$. Given $x = 2, y = 5, w = 1, b = 1, \eta = 0.1$, compute the updated $w$ and $b$.  
**Solution:**
- Forward: $\hat{y} = 1(2) + 1 = 3$; $\mathcal{L} = \frac{1}{2}(3 - 5)^2 = 2$.
- Backward: $\frac{\partial \mathcal{L}}{\partial \hat{y}} = \hat{y} - y = -2$.
- $\frac{\partial \mathcal{L}}{\partial w} = (-2)(2) = -4$; $\frac{\partial \mathcal{L}}{\partial b} = (-2)(1) = -2$.
- Update: $w \leftarrow 1 - 0.1(-4) = \mathbf{1.4}$; $b \leftarrow 1 - 0.1(-2) = \mathbf{1.2}$.

### Solved Example 2: Why Deep Sigmoid Networks Vanish
**Problem:** Upper-bound the gradient shrinkage across 10 sigmoid layers if weights are bounded so $|w| \le 1$.  
**Solution:** Maximum derivative of sigmoid is $\sigma'(0) = 0.25$. Across 10 layers, gradient magnitude shrinks by at most $(0.25)^{10} \approx \mathbf{9.5 \times 10^{-7}}$—early layers effectively stop learning.

### Practice Questions
1. Why does initializing all weights of an MLP to zero prevent neurons in a hidden layer from learning distinct features?
2. Compare **Xavier/Glorot** initialization (for $\tanh$/sigmoid) with **He/Kaiming** initialization (for ReLU).
3. Trace how **Batch Normalization** differs between training mode and inference mode.
4. Derive the combined softmax + cross-entropy gradient $\frac{\partial \mathcal{L}}{\partial z_k} = \hat{p}_k - y_k$.

---

## 4. Quick Revision Summary

- Backpropagation is simply the chain rule executed backward while caching forward activations.
- **ReLU**, proper initialization (He/Xavier), **Batch/Layer Norm**, and **residual connections** combat vanishing/exploding gradients.
- Always call `opt.zero_grad()` before `loss.backward()` in PyTorch (gradients accumulate by default).
- **Common exam pitfalls:** Confusing backpropagation (computing gradients) with gradient descent (updating weights); forgetting symmetry breaking at initialization; assuming ReLU is differentiable at $0$ (in practice a subgradient $0$ is used).

---

## 5. References & Further Reading

- [Dive into Deep Learning — Multilayer Perceptrons & Backprop](https://d2l.ai)
- [PyTorch Documentation — Autograd & Optimizers](https://pytorch.org)
- [MIT OpenCourseWare — Deep Learning](https://ocw.mit.edu)
