# Attention Mechanisms and Transformer Architectures

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 3, Semester 6
> - **Subject:** `DCS601` — Deep Learning
> - **Unit:** Unit 4 — Attention Mechanisms and Transformers
> - **Topic:** Scaled dot-product attention, multi-head attention, positional encoding, residual + LayerNorm, complexity
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

RNNs process tokens strictly sequentially, blocking GPU parallelism and compressing history into a fixed vector. **Attention** lets every token query every other token in a single matrix operation, giving path length $O(1)$ between distant positions. The **Transformer** architecture discards recurrence entirely in favor of stacked **Multi-Head Self-Attention (MHA)** and position-wise **Feed-Forward Networks (FFNs)** wrapped in residual connections and **Layer Normalization**.

Because self-attention is **permutation-equivariant**, it has no intrinsic sense of word order. **Positional encodings** (sinusoidal waves, learned embeddings, or modern **RoPE** rotary embeddings) inject order information. In autoregressive decoders, a **causal mask** sets future attention logits to $-\infty$ before softmax so token $t$ attends only to positions $\le t$.

| Design Choice | Encoder (e.g., BERT) | Decoder (e.g., GPT) | Encoder-Decoder (e.g., T5) |
| :--- | :--- | :--- | :--- |
| Self-Attention Mask | Bidirectional (none) | Causal (triangular) | Bidirectional enc / Causal dec |
| Cross-Attention | None | None | Dec queries attend to Enc K, V |
| Primary Strength | Understanding / tagging | Autoregressive generation | Seq2Seq translation/summary |

```mermaid
flowchart TD
    X["Token Embeddings + Positional Encoding"] --> LN1["LayerNorm"]
    LN1 --> MHA["Multi-Head Self-Attention"]
    MHA --> A1["Residual Add (+)"]
    X --> A1
    A1 --> LN2["LayerNorm"]
    LN2 --> FFN["Position-wise FFN"]
    FFN --> A2["Residual Add (+)"]
    A1 --> A2
```

---

## 2. Standard Formulas, Algorithms & Code

**Scaled dot-product attention** with Queries $Q$, Keys $K$, Values $V$ and head dimension $d_k$:

$$\text{Attention}(Q, K, V) = \text{softmax}\!\left(\frac{Q K^\top}{\sqrt{d_k}} + M\right) V$$

Dividing by $\sqrt{d_k}$ keeps dot-product variance near $1$ (assuming unit-variance entries), preventing softmax saturation and vanishing gradients. **Multi-Head Attention** runs $h$ parallel subspaces ($d_k = d_{\text{model}} / h$):

$$\text{MHA}(X) = \text{Concat}(\text{head}_1, \dots, \text{head}_h)\, W^O, \qquad \text{head}_i = \text{Attention}(XW_i^Q, XW_i^K, XW_i^V)$$

```python
import math, torch, torch.nn.functional as F

def scaled_dot_product_attention(q, k, v, causal=False):
    d_k = q.size(-1)
    scores = (q @ k.transpose(-2, -1)) / math.sqrt(d_k)
    if causal:
        T = q.size(-2)
        mask = torch.triu(torch.ones(T, T, device=q.device, dtype=torch.bool), diagonal=1)
        scores = scores.masked_fill(mask, float("-inf"))
    weights = F.softmax(scores, dim=-1)
    return weights @ v, weights
```

---

## 3. Original Worked Examples & Practice Questions

### Solved Example 1: Self-Attention Output by Hand
**Problem:** Let $Q = [[1, 0]]$, $K = [[1, 0], [0, 1]]$, $V = [[2, 4], [6, 8]]$, $d_k = 2$. Compute the attention output.  
**Solution:**
- Raw dot products: $Q K^\top = [1, 0]$.
- Scaled scores: $[1/\sqrt{2}, 0] \approx [0.707, 0]$.
- Softmax: $e^{0.707} \approx 2.028$, $e^0 = 1$, sum $= 3.028 \implies w \approx [0.670, 0.330]$.
- Output: $0.670 \cdot [2, 4] + 0.330 \cdot [6, 8] = \mathbf{[3.32, 5.32]}$.

### Solved Example 2: Time Complexity Comparison
**Problem:** Compare per-layer compute complexity of self-attention vs. a recurrent layer for sequence length $n$ and model width $d$.  
**Solution:** Self-attention forms $QK^\top \in \mathbb{R}^{n \times n}$, costing **$O(n^2 d)$** time (and $O(n^2)$ memory), whereas an RNN costs $O(n d^2)$. When $n \ll d$ (short/medium context, wide model), self-attention is faster; for very long contexts ($n \gg d$), attention dominates.

### Practice Questions
1. Why is **Pre-LN** (LayerNorm before sub-layer) generally easier to train without long warmup than the original **Post-LN** design?
2. Show mathematically that for independent standard normal vectors $q, k \in \mathbb{R}^{d_k}$, $\text{Var}(q^\top k) = d_k$.
3. How does **FlashAttention** avoid materializing the full $n \times n$ attention matrix in slow GPU HBM memory?
4. Compute the parameter count of a single Multi-Head Attention block with $d_{\text{model}} = 512$ and $h = 8$ heads (with biases).

---

## 4. Quick Revision Summary

- Attention computes dynamic, content-based routing over all tokens in parallel ($O(1)$ path length).
- Scaling by $1/\sqrt{d_k}$ stabilizes softmax variance; **causal masking** prevents future-token leakage in decoders.
- Transformers trade recurrent $O(n)$ serial steps for $O(n^2)$ pairwise attention memory/compute.
- **Common exam pitfalls:** Replacing $-\infty$ mask entries with $0$ (gives $e^0 = 1$, still leaking probability mass!); forgetting positional encodings; mixing up **LayerNorm** (per-token across feature dim) with **BatchNorm** (across batch dim).

---

## 5. References & Further Reading

- [arXiv — Attention Is All You Need (Vaswani et al.)](https://arxiv.org)
- [Dive into Deep Learning — Attention Mechanisms and Transformers](https://d2l.ai)
- [PyTorch Documentation — Scaled Dot Product Attention](https://pytorch.org)
