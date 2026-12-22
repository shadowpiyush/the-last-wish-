# Word Embeddings and Vector Semantics

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 4, Semester 7
> - **Subject:** `DAI701` — Natural Language Processing
> - **Unit:** Unit 2 — Word Embeddings and Vector Semantics
> - **Topic:** Distributional hypothesis, TF-IDF, cosine similarity, Word2Vec (CBOW/Skip-gram), negative sampling, GloVe
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

One-hot encodings treat every word as orthogonal, erasing similarity between `"car"` and `"automobile"`. **Vector semantics** builds on the **distributional hypothesis**: words appearing in similar contexts share similar meanings.

Classical count-based models represent documents or words via sparse matrices weighted by **TF-IDF**, which rewards terms frequent in a document yet rare across the corpus. **Dense static embeddings** compress semantics into low-dimensional vectors ($d \approx 100\text{–}300$):
- **Word2Vec (Skip-gram / CBOW):** Predictive shallow neural model. *Skip-gram* predicts context words given a center word (better for rare words); *CBOW* averages context vectors to predict the center word (faster). **Negative sampling** replaces an expensive full-vocabulary softmax with binary logistic classification against $k$ noise words.
- **GloVe:** Factorizes global log-co-occurrence counts directly via weighted least squares, blending local context windows with corpus-wide statistics.

| Method | Matrix / Strategy | Vector Type | Strengths | Limitations |
| :--- | :--- | :--- | :--- | :--- |
| One-Hot | Identity indicator | Sparse, $\|V\|$ | Trivial | Zero similarity notion |
| TF-IDF | Term × Doc weights | Sparse, $\|V\|$ | Fast retrieval baseline | Ignores synonyms/order |
| Word2Vec | Local prediction + SGNS | Dense, $d$ | Captures analogies | Static (1 vector/word) |
| GloVe | Global log co-occurrence | Dense, $d$ | Global stats + fast | Static (ignores polysemy) |

```mermaid
flowchart LR
    T["Center Word w_t"] --> E["Input Embedding v_t"]
    E --> P["Predict Context w_{t+j}"]
    P --> N["Negative Sampling: 1 pos vs. k noise words"]
```

---

## 2. Standard Formulas, Algorithms & Code

**Smoothed TF-IDF** and **Cosine Similarity** (length-normalized dot product):

$$\text{tfidf}(t, d) = \text{tf}(t, d) \cdot \log\!\left(\frac{N}{\text{df}(t)}\right), \qquad \cos(u, v) = \frac{u^\top v}{\|u\|_2 \|v\|_2}$$

**Skip-gram with Negative Sampling (SGNS)** loss for center vector $v_c$, true context $u_o$, and $k$ negative samples $u_n \sim P_n(w) \propto \text{freq}(w)^{3/4}$:

$$\mathcal{L}_{\text{SGNS}} = -\log \sigma(u_o^\top v_c) - \sum_{i=1}^k \log \sigma(-u_{n_i}^\top v_c)$$

**GloVe** weighted least-squares objective on co-occurrence count $X_{ij}$:

$$J = \sum_{i,j=1}^V f(X_{ij})\big(w_i^\top \tilde{w}_j + b_i + \tilde{b}_j - \log X_{ij}\big)^2$$

```python
import numpy as np

def cosine_sim(u, v):
    return float(np.dot(u, v) / (np.linalg.norm(u) * np.linalg.norm(v) + 1e-12))

def sgns_loss(v_c, u_pos, u_negs):
    sig = lambda x: 1.0 / (1.0 + np.exp(-x))
    pos = -np.log(sig(u_pos @ v_c) + 1e-12)
    neg = -np.sum(np.log(sig(-(u_negs @ v_c)) + 1e-12))
    return float(pos + neg)
```

---

## 3. Original Worked Examples & Practice Questions

### Solved Example 1: Cosine Similarity & Vector Analogy
**Problem:** Compute $\cos(u, v)$ for $u = [1, 2, 2]$ and $v = [2, 0, 1]$.  
**Solution:** $u^\top v = 1(2) + 2(0) + 2(1) = 4$. Norms: $\|u\|_2 = \sqrt{1+4+4} = 3$; $\|v\|_2 = \sqrt{4+0+1} = \sqrt{5} \approx 2.236$.  
$\cos(u, v) = \frac{4}{3\sqrt{5}} \approx \mathbf{0.596}$.

### Solved Example 2: TF-IDF Weighting
**Problem:** A term appears 3 times in a 100-word document (`tf = 0.03`). It appears in 10 out of $N = 1{,}000$ documents. Compute TF-IDF (base-10 log).  
**Solution:** $\text{idf} = \log_{10}(1000/10) = \log_{10}(100) = 2.0$.  
$\text{tfidf} = 0.03 \times 2.0 = \mathbf{0.06}$. A stop word appearing in all 1,000 docs gets $\log_{10}(1) = 0$.

### Practice Questions
1. Explain why Word2Vec unigram noise distribution raises word frequencies to the $3/4$ power instead of using raw frequencies.
2. Contrast **SGNS** complexity ($O(k \cdot d)$ per step) with full hierarchical or naive softmax ($O(|V| \cdot d)$).
3. Why do static embeddings fail to distinguish `"river bank"` from `"investment bank"`?
4. Verify how shifting a document vector by duplicating its text leaves cosine similarity unchanged but changes Euclidean distance.

---

## 4. Quick Revision Summary

- **TF-IDF** down-weights ubiquitous terms; **cosine similarity** compares direction regardless of document length.
- **Skip-gram** predicts context from center word; **CBOW** predicts center from averaged context; **negative sampling** makes training scale to huge vocabularies.
- **GloVe** directly regresses dot products onto log co-occurrence counts.
- **Common exam pitfalls:** Computing Euclidean distance on unnormalized document vectors; thinking Word2Vec assigns different vectors to different word senses (static embeddings collapse all senses into one vector); forgetting the minus sign inside $\sigma(-u_n^\top v_c)$ in SGNS.

---

## 5. References & Further Reading

- [Stanford CS224N — Word Vectors (Word2Vec & GloVe)](https://web.stanford.edu)
- [arXiv — Efficient Estimation of Word Representations in Vector Space (Mikolov et al.)](https://arxiv.org)
- [scikit-learn Documentation — Feature Extraction (`TfidfVectorizer`)](https://scikit-learn.org)
