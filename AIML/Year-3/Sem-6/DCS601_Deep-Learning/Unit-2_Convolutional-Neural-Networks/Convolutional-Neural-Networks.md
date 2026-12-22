# Convolutional Neural Networks (CNNs)

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 3, Semester 6
> - **Subject:** `DCS601` — Deep Learning
> - **Unit:** Unit 2 — Convolutional Neural Networks
> - **Topic:** Convolutions, padding/stride, receptive fields, pooling, residual blocks (ResNet), parameter efficiency
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Flattening a $224 \times 224 \times 3$ image into a dense MLP layer destroys 2D spatial layout and explodes parameter counts. **Convolutional Neural Networks (CNNs)** exploit two inductive biases of visual data: **local connectivity** (nearby pixels form edges and textures) and **weight sharing** (a small learnable kernel scans the entire spatial grid, providing approximate **translation equivariance**).

A standard CNN stage combines:
- **Convolutional layer:** Learns $C_{\text{out}}$ 3D filters of size $C_{\text{in}} \times k \times k$ (plus one bias each).
- **Normalization + Activation:** Typically BatchNorm followed by ReLU.
- **Pooling layer (Max / Avg):** Downsamples feature maps, widening the **receptive field** and adding mild translation invariance.
- **Residual skip connection (ResNet):** Adds the block input directly to its output ($y = \mathcal{F}(x) + x$), enabling unimpeded gradient flow in networks 50–150+ layers deep.

| Architecture | Key Innovation | Depth (Typical) | Spatial Downsampling |
| :--- | :--- | :--- | :--- |
| LeNet-5 | Classic Conv-Pool-FC | 5 | Average pooling |
| AlexNet | ReLU, Dropout, GPU training | 8 | Overlapping max-pool |
| VGG-16 | Stacked $3\times 3$ convs | 16 | $2\times 2$ max-pool |
| ResNet-50 | Identity skip connections | 50 | Strided conv + Global Avg Pool |

```mermaid
flowchart LR
    I["Input (C_in, H, W)"] --> C1["Conv 3x3 + BN + ReLU"]
    C1 --> C2["Conv 3x3 + BN"]
    I -- "Identity Skip (+)" --> ADD["Add"]
    C2 --> ADD
    ADD --> O["ReLU Output"]
```

---

## 2. Standard Formulas, Algorithms & Code

For input spatial size $H$, kernel size $k$, padding $p$, stride $s$, and dilation $d$ (usually $d = 1$), output size is:

$$H_{\text{out}} = \left\lfloor \frac{H + 2p - d(k - 1) - 1}{s} \right\rfloor + 1$$

Total learnable parameters in a standard 2D conv layer with biases:

$$\text{Params} = C_{\text{out}} \cdot \big(C_{\text{in}} \cdot k_H \cdot k_W + 1\big)$$

Replacing a single $5 \times 5$ conv (25 weights per channel pair) with two stacked $3 \times 3$ convs (18 weights) achieves the same $5 \times 5$ receptive field with $28\%$ fewer parameters and an extra ReLU non-linearity.

```python
import torch
import torch.nn as nn

class ResidualBlock(nn.Module):
    def __init__(self, channels):
        super().__init__()
        self.block = nn.Sequential(
            nn.Conv2d(channels, channels, kernel_size=3, padding=1, bias=False),
            nn.BatchNorm2d(channels),
            nn.ReLU(inplace=True),
            nn.Conv2d(channels, channels, kernel_size=3, padding=1, bias=False),
            nn.BatchNorm2d(channels),
        )
        self.relu = nn.ReLU(inplace=True)

    def forward(self, x):
        return self.relu(self.block(x) + x)

out = ResidualBlock(64)(torch.randn(2, 64, 32, 32))
print(out.shape)  # torch.Size([2, 64, 32, 32])
```

---

## 3. Original Worked Examples & Practice Questions

### Solved Example 1: Output Feature Map Shape & Parameters
**Problem:** An input volume of `32 × 32 × 3` passes through `Conv2d(in=3, out=16, k=5, p=0, s=1)` with bias, then `2 × 2` MaxPool with stride 2. Find output shapes and conv parameter count.  
**Solution:**
- After Conv: $H_{\text{out}} = \lfloor(32 + 0 - 5)/1\rfloor + 1 = 28 \implies \mathbf{28 \times 28 \times 16}$.
- Parameters: $16 \times (3 \times 5 \times 5 + 1) = 16 \times 76 = \mathbf{1{,}216}$.
- After Pool: $\lfloor(28 - 2)/2\rfloor + 1 = 14 \implies \mathbf{14 \times 14 \times 16}$ (0 learnable parameters).

### Solved Example 2: Designing "Same" Padding
**Problem:** What padding $p$ preserves spatial size $H_{\text{out}} = H$ for stride $s = 1$ and kernel size $k = 7$?  
**Solution:** Setting $H + 2p - k + 1 = H \implies p = (k - 1)/2 = (7 - 1)/2 = \mathbf{3}$.

### Practice Questions
1. Compute the effective receptive field of three consecutive $3 \times 3$ conv layers (stride 1, padding 1).
2. Explain how **$1 \times 1$ convolutions** act as bottleneck channel reducers in Inception and ResNet-50.
3. Calculate the parameter reduction of a **depthwise separable convolution** ($k = 3, C_{\text{in}} = 64, C_{\text{out}} = 128$) versus a standard convolution.
4. Why does Global Average Pooling (GAP) before the classifier reduce overfitting compared to giant flattened FC layers?

---

## 4. Quick Revision Summary

- Convolutions achieve efficiency via **local receptive fields** + **weight sharing** across spatial positions.
- Note that mathematically, DL frameworks usually implement **cross-correlation** (no kernel flip), which is equivalent once weights are learned.
- Residual skip connections solve the **degradation problem** in very deep CNNs by turning blocks into residual learners $\mathcal{F}(x) = H(x) - x$.
- **Common exam pitfalls:** Forgetting the channel dimension $C_{\text{in}}$ when counting conv parameters; counting parameters in pooling layers (there are zero!); omitting `bias=False` when followed immediately by BatchNorm (redundant shift).

---

## 5. References & Further Reading

- [Dive into Deep Learning — Convolutional Neural Networks](https://d2l.ai)
- [PyTorch Documentation — `torch.nn.Conv2d`](https://pytorch.org)
- [arXiv — Deep Residual Learning for Image Recognition (He et al.)](https://arxiv.org)
