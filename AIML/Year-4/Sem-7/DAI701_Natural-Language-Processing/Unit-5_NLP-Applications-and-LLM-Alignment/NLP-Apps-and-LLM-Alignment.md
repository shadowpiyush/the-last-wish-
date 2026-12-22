# NLP Applications and LLM Alignment

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 4, Semester 7
> - **Subject:** `DAI701` — Natural Language Processing
> - **Unit:** Unit 5 — NLP Applications and LLM Alignment
> - **Topic:** Machine translation, RAG, RLHF (PPO) vs. DPO, automatic evaluation (BLEU, ROUGE, BERTScore)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Pretrained LLMs excel at fluent text completion yet often hallucinate outdated facts or fail to follow human instructions safely. Modern NLP pipelines bridge this gap with two complementary layers:
- **Retrieval-Augmented Generation (RAG):** Encodes external documents into a dense vector index, retrieves the top-$k$ relevant chunks at query time, and conditions generation on them—reducing hallucinations and adding updatable grounding with citations without retraining weights.
- **Post-Training Alignment:** After **Supervised Fine-Tuning (SFT)** on demonstrations, **RLHF** trains a reward model $r_\phi(x, y)$ on human preference pairs $(y_w \succ y_l)$ and optimizes the policy with PPO plus a KL penalty against the reference model. **Direct Preference Optimization (DPO)** eliminates the separate reward model and RL loop by deriving a closed-form binary classification loss directly on preferred vs. rejected completions.

For **machine translation (MT)** and **summarization**, classical evaluation compares $n$-gram overlap (**BLEU** is precision-oriented with brevity penalty; **ROUGE** is recall-oriented), while **BERTScore** compares contextual embedding similarity.

| Alignment / Metric | Mechanism | Focus / Advantage | Key Limitation |
| :--- | :--- | :--- | :--- |
| RLHF (PPO) | Reward model + online RL | Handles complex feedback | Unstable, 4 models in memory |
| DPO | Direct preference cross-entropy | Simple, stable, offline | Sensitive to preference drift |
| BLEU | Clipped $n$-gram precision + BP | Standard MT baseline | Misses paraphrases |
| ROUGE-L | Longest common subsequence | Summarization recall | Surface lexical match only |

```mermaid
flowchart LR
    Q["User Query"] --> R["Dense Retriever (top-k)"]
    DB[("Vector Knowledge Base")] --> R
    R --> C["Context Chunks + Query"]
    C --> LLM["Aligned LLM (SFT + RLHF/DPO)"]
    LLM --> A["Grounded Answer"]
```

---

## 2. Standard Formulas, Algorithms & Code

**BLEU** with geometric mean of clipped $n$-gram precisions $p_n$ (up to $N = 4$) and brevity penalty $\text{BP}$ ($c$ = candidate length, $r$ = reference length):

$$\text{BLEU} = \text{BP} \cdot \exp\!\left(\sum_{n=1}^N w_n \log p_n\right), \qquad \text{BP} = \begin{cases} 1 & c > r \\ e^{1 - r/c} & c \le r \end{cases}$$

**DPO loss** directly increases log-probability margin of preferred response $y_w$ over rejected $y_l$ relative to frozen reference policy $\pi_{\text{ref}}$:

$$\mathcal{L}_{\text{DPO}}(\theta) = -\mathbb{E}_{(x, y_w, y_l)}\!\left[\log \sigma\!\left(\beta \log\frac{\pi_\theta(y_w \mid x)}{\pi_{\text{ref}}(y_w \mid x)} - \beta \log\frac{\pi_\theta(y_l \mid x)}{\pi_{\text{ref}}(y_l \mid x)}\right)\right]$$

```python
import torch, torch.nn.functional as F

def dpo_loss(pi_w, pi_l, ref_w, ref_l, beta=0.1):
    # inputs are summed log-probabilities of completion tokens
    log_ratio_w = pi_w - ref_w
    log_ratio_l = pi_l - ref_l
    return -F.logsigmoid(beta * (log_ratio_w - log_ratio_l)).mean()

loss = dpo_loss(torch.tensor([-10.0]), torch.tensor([-14.0]),
                torch.tensor([-11.0]), torch.tensor([-12.0]), beta=0.1)
print(f"DPO loss: {loss.item():.4f}")
```

---

## 3. Original Worked Examples & Practice Questions

### Solved Example 1: Clipped Unigram Precision & Brevity Penalty
**Problem:** Reference: `"the cat sat on the mat"` ($r = 6$). Candidate: `"the the the the"` ($c = 4$). Compute unigram BLEU ($N = 1$).  
**Solution:** Raw unigram precision would falsely score $4/4 = 1.0$. With **clipping** to max reference count (`"the"` occurs twice in reference), clipped precision $p_1 = 2/4 = 0.5$.  
Since $c = 4 < r = 6$, $\text{BP} = e^{1 - 6/4} = e^{-0.5} \approx 0.607$.  
Thus $\text{BLEU-1} = 0.607 \times 0.5 = \mathbf{0.303}$.

### Solved Example 2: DPO Margin Calculation
**Problem:** Given $\log \pi_\theta(y_w) - \log \pi_{\text{ref}}(y_w) = +2.0$, $\log \pi_\theta(y_l) - \log \pi_{\text{ref}}(y_l) = -1.0$, and $\beta = 0.5$, find the DPO loss.  
**Solution:** Margin $= 0.5 \times (2.0 - (-1.0)) = 1.5$. Loss $= -\ln \sigma(1.5) = \ln(1 + e^{-1.5}) \approx \mathbf{0.201}$.

### Practice Questions
1. Why is a **KL penalty** against $\pi_{\text{ref}}$ essential in both RLHF and DPO (preventing **reward hacking**)?
2. Diagnose the two main failure modes of a **RAG** pipeline: retrieval failure vs. generation faithfulness failure.
3. Explain why **ROUGE** uses recall while **BLEU** uses precision, and give a task where each shines.
4. Describe how **hybrid search** (BM25 lexical + dense vector embeddings via Reciprocal Rank Fusion) improves RAG recall.

---

## 4. Quick Revision Summary

- **RAG** grounds LLMs in external knowledge bases without retraining weights; chunk size and retriever quality govern accuracy.
- **SFT** teaches task format; **RLHF/DPO** aligns behavior to human preferences (helpfulness, harmlessness, honesty).
- **BLEU** = precision + clipping + BP; **ROUGE** = recall; **BERTScore** = semantic similarity.
- **Common exam pitfalls:** Computing unclipped $n$-gram precision in BLEU; forgetting the brevity penalty when $c < r$; confusing DPO (offline, no reward model) with PPO (online RL with reward model).

---

## 5. References & Further Reading

- [arXiv — Direct Preference Optimization (Rafailov et al.)](https://arxiv.org)
- [arXiv — Retrieval-Augmented Generation for Knowledge-Intensive NLP (Lewis et al.)](https://arxiv.org)
- [Stanford CS224N — NLP Evaluation & Alignment](https://web.stanford.edu)
