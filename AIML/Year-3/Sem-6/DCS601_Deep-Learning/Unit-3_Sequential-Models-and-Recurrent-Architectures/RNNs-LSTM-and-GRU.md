# Sequential Models and Recurrent Architectures

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 3, Semester 6
> - **Subject:** `DCS601` — Deep Learning
> - **Unit:** Unit 3 — Sequential Models and Recurrent Architectures
> - **Topic:** Vanilla RNN, BPTT, vanishing/exploding gradients, LSTM gates, GRU, bidirectional & stacked RNNs
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Feedforward networks assume fixed-size, independent inputs. Sequential data—text, speech, time series—exhibits variable length and temporal dependency. A **Recurrent Neural Network (RNN)** maintains a hidden state $h_t$ updated at every time step using the **same shared weights** across time, enabling arbitrary sequence lengths with compact parameter count.

Training uses **Backpropagation Through Time (BPTT)**, which unrolls the recurrence across $T$ steps. Multiplying repeatedly by the recurrent Jacobian $W_{hh}$ causes gradients to shrink exponentially (**vanishing gradients**, preventing long-range memory) or blow up (**exploding gradients**, mitigated via **gradient clipping**).

**Long Short-Term Memory (LSTM)** introduces a separate **cell state** $c_t$ acting as an additive conveyor belt controlled by three sigmoid gates (**forget**, **input**, **output**). **Gated Recurrent Unit (GRU)** merges cell and hidden states using only two gates (**update** and **reset**), cutting parameter count by ~25% with comparable performance on many tasks.

| Architecture | Memory States | Gates | Long-Range Memory | Relative Params |
| :--- | :--- | :--- | :--- | :--- |
| Vanilla RNN | $h_t$ | 0 | Poor (vanishes fast) | $1\times$ |
| GRU | $h_t$ | 2 (reset, update) | Good | $\approx 3\times$ |
| LSTM | $h_t, c_t$ | 3 (forget, input, output) | Very Good | $\approx 4\times$ |

```mermaid
flowchart LR
    Cprev["c_{t-1}"] -- "× f_t (Forget)" --> ADD["(+)"]
    IN["i_t ⊙ g_t (Input)"] --> ADD
    ADD --> Ccurr["c_t"]
    Ccurr --> TH["tanh"] --> MUL["× o_t (Output)"] --> Hcurr["h_t"]
```

---

## 2. Standard Formulas, Algorithms & Code

Vanilla RNN recurrence: $h_t = \tanh(W_{xh} x_t + W_{hh} h_{t-1} + b_h)$.

**LSTM** gate and state equations at step $t$:

$$f_t = \sigma(W_f[h_{t-1}, x_t]+b_f), \qquad i_t = \sigma(W_i[h_{t-1}, x_t]+b_i), \qquad o_t = \sigma(W_o[h_{t-1}, x_t]+b_o)$$

$$\tilde{c}_t = \tanh(W_c[h_{t-1}, x_t]+b_c), \qquad c_t = f_t \odot c_{t-1} + i_t \odot \tilde{c}_t, \qquad h_t = o_t \odot \tanh(c_t)$$

Because $\frac{\partial c_t}{\partial c_{t-1}} \approx f_t$, setting forget-gate bias near $+1$ lets gradients flow nearly intact over dozens of steps.

```python
import torch
import torch.nn as nn

class SeqClassifier(nn.Module):
    def __init__(self, input_dim, hidden_dim, num_classes):
        super().__init__()
        self.lstm = nn.LSTM(input_dim, hidden_dim, batch_first=True, bidirectional=True)
        self.fc = nn.Linear(hidden_dim * 2, num_classes)

    def forward(self, x):
        _, (h_n, _) = self.lstm(x)              # h_n: (2, batch, hidden)
        h_cat = torch.cat([h_n[-2], h_n[-1]], dim=-1)
        return self.fc(h_cat)

logits = SeqClassifier(16, 32, 3)(torch.randn(4, 10, 16))
print(logits.shape)  # torch.Size([4, 3])
```

---

## 3. Original Worked Examples & Practice Questions

### Solved Example 1: Parameter Count of Vanilla RNN vs. LSTM
**Problem:** Given input dimension $d = 10$ and hidden dimension $h = 20$, count parameters (including one bias vector per gate) for a Vanilla RNN and an LSTM.  
**Solution:** Each affine gate computes $W_x x_t + W_h h_{t-1} + b$, taking $h(d + h) + h = h(d + h + 1) = 20(10 + 20 + 1) = 620$ parameters.
- Vanilla RNN (1 transform): $\mathbf{620}$ parameters.
- LSTM (4 transforms: $f, i, o, \tilde{c}$): $4 \times 620 = \mathbf{2{,}480}$ parameters. (PyTorch stores two biases per gate, adding $4h = 80$.)

### Solved Example 2: Gradient Clipping by Norm
**Problem:** A gradient vector $g = [3, 4]$ is clipped to max L2 norm $\tau = 2.5$. Find the clipped gradient.  
**Solution:** $\|g\|_2 = \sqrt{9 + 16} = 5 > 2.5$. Scale factor $= \tau / \|g\|_2 = 0.5$. Clipped gradient: $\mathbf{[1.5, 2.0]}$.

### Practice Questions
1. Explain why **Bidirectional RNNs** cannot be used directly for causal autoregressive next-token prediction.
2. Write out the **GRU** equations ($z_t, r_t, \tilde{h}_t, h_t$) and compare the total parameter count to Example 1.
3. Describe **truncated BPTT** and the tradeoff in choosing chunk length $k$.
4. Why does adding $c_{t-1}$ instead of multiplying solely by $W_{hh}$ mitigate vanishing gradients in LSTMs?

---

## 4. Quick Revision Summary

- RNNs share weights across time steps; BPTT unrolls the graph and suffers from vanishing/exploding gradients.
- **LSTM** preserves long-range context via the additive cell-state highway $c_t = f_t \odot c_{t-1} + i_t \odot \tilde{c}_t$.
- **GRU** is lighter (2 gates, no separate $c_t$); **gradient clipping** handles exploding gradients, not vanishing ones.
- **Common exam pitfalls:** Thinking gradient clipping fixes *vanishing* gradients (it only caps *exploding* norms); forgetting to double the linear head size when `bidirectional=True`; neglecting the sequential $O(T)$ bottleneck that prevents parallel training across time steps.

---

## 5. References & Further Reading

- [Dive into Deep Learning — Recurrent Neural Networks & LSTMs](https://d2l.ai)
- [PyTorch Documentation — `torch.nn.LSTM` & `torch.nn.GRU`](https://pytorch.org)
- [arXiv — Learning Phrase Representations using RNN Encoder-Decoder (Cho et al.)](https://arxiv.org)
