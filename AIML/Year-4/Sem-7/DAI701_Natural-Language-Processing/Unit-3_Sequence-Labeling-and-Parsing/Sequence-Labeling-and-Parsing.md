# Sequence Labeling and Parsing

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 4, Semester 7
> - **Subject:** `DAI701` — Natural Language Processing
> - **Unit:** Unit 3 — Sequence Labeling and Parsing
> - **Topic:** POS tagging, NER (BIO), HMM, Viterbi DP, CRFs, CKY constituency parsing, dependency parsing
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

**Sequence labeling** assigns a tag $y_t$ to every token $x_t$—powering **Part-of-Speech (POS)** tagging and **Named Entity Recognition (NER)** (using **BIO** tags: `B-PER`, `I-PER`, `O`). **Hidden Markov Models (HMMs)** take a *generative* view, modeling joint probability $P(x, y)$ via transition probabilities $A$ and emission probabilities $B$, and decode the most probable tag sequence efficiently using **Viterbi dynamic programming**.

Because HMMs make strong independence assumptions and cannot consume arbitrary overlapping word features, **linear-chain Conditional Random Fields (CRFs)** model the *discriminative* conditional probability $P(y \mid x)$ directly, normalizing globally over the whole sequence to avoid the **label bias problem**.

Beyond flat tags, **syntactic parsing** recovers grammatical structure: **Constituency parsing** builds phrase-structure trees from Context-Free Grammars (CFGs) in Chomsky Normal Form using the **$O(n^3 |G|)$ CKY chart parser**; **Dependency parsing** links head words directly to dependents via arc-factored or transition-based (`shift`/`reduce`) algorithms.

| Task / Model | Type | Key Assumption | Decoding Algorithm | Complexity |
| :--- | :--- | :--- | :--- | :--- |
| HMM Tagger | Generative | 1st-order Markov + indep. emissions | Viterbi DP | $O(T S^2)$ |
| Linear-Chain CRF | Discriminative | Global partition over tag seq. | Viterbi DP | $O(T S^2)$ |
| CKY Parser | CFG Constituency | Grammar in CNF ($A \to BC, A \to w$) | Bottom-up DP | $O(n^3 \|G\|)$ |
| Shift-Reduce Dep. | Dependency | Greedy/beam stack-buffer ops | Transition actions | $O(n)$ |

```mermaid
flowchart LR
    S0["Start"] -- "A(s_i | s_{i-1})" --> S1["Tag y_1"] -- "A" --> S2["Tag y_2"]
    S1 -- "B(x_1 | y_1)" --> W1["Word x_1"]
    S2 -- "B(x_2 | y_2)" --> W2["Word x_2"]
```

---

## 2. Standard Formulas, Algorithms & Code

**Viterbi recursion** over $S$ tags and sequence length $T$ (computed in log-space in practice to prevent underflow):

$$v_t(s) = \max_{s' \in S} \Big[v_{t-1}(s') \cdot A_{s', s}\Big] \cdot B_s(x_t)$$

**Linear-chain CRF** conditional distribution with feature vector $f_k$ and global partition function $Z(x)$:

$$P(y \mid x) = \frac{1}{Z(x)} \exp\!\left(\sum_{t=1}^T \sum_k w_k f_k(y_{t-1}, y_t, x, t)\right)$$

```python
import math

def viterbi(obs, states, start_p, trans_p, emit_p):
    T = len(obs)
    dp = [{s: math.log(start_p[s] * emit_p[s].get(obs[0], 1e-9) + 1e-12) for s in states}]
    bp = []
    for t in range(1, T):
        cur, ptr = {}, {}
        for s in states:
            score, best_prev = max(
                (dp[t-1][p] + math.log(trans_p[p][s] + 1e-12), p) for p in states
            )
            cur[s] = score + math.log(emit_p[s].get(obs[t], 1e-9) + 1e-12)
            ptr[s] = best_prev
        dp.append(cur); bp.append(ptr)
    last = max(states, key=lambda s: dp[-1][s])
    path = [last]
    for ptr in reversed(bp):
        path.append(ptr[path[-1]])
    return list(reversed(path))
```

---

## 3. Original Worked Examples & Practice Questions

### Solved Example 1: Two-Step Viterbi Decoding
**Problem:** States `{N, V}`, word sequence `["dogs", "run"]`.  
$\pi = \{N: 0.8, V: 0.2\}$; $A(N\!\to\!N)=0.2, A(N\!\to\!V)=0.8, A(V\!\to\!N)=0.7, A(V\!\to\!V)=0.3$;  
$B_N(\text{dogs})=0.5, B_V(\text{dogs})=0.1, B_N(\text{run})=0.2, B_V(\text{run})=0.6$. Find the best tag sequence.  
**Solution:**
- $t=1$ (`"dogs"`): $v_1(N) = 0.8 \times 0.5 = 0.40$; $v_1(V) = 0.2 \times 0.1 = 0.02$.
- $t=2$ (`"run"`):
  - $v_2(N) = \max(0.40 \times 0.2,\; 0.02 \times 0.7) \times 0.2 = 0.08 \times 0.2 = 0.016$ (from `N`).
  - $v_2(V) = \max(0.40 \times 0.8,\; 0.02 \times 0.3) \times 0.6 = 0.32 \times 0.6 = \mathbf{0.192}$ (from `N`).
Backtracking gives **`[N, V]`** (`"dogs/N run/V"`).

### Solved Example 2: CKY Grammar Preparation
**Problem:** Convert CFG rule `S -> NP VP PP` into Chomsky Normal Form (CNF).  
**Solution:** CNF permits only $A \to BC$ or $A \to a$ (terminal). Introduce a fresh non-terminal `X1`: `S -> X1 PP` and `X1 -> NP VP`.

### Practice Questions
1. Explain why enumerating all tag sequences brute-force costs $O(S^T)$, while Viterbi drops it to $O(T S^2)$.
2. Contrast **exact-match** vs. **entity-level F1** evaluation for BIO-tagged NER output.
3. Trace the **arc-standard** shift-reduce transitions (`SHIFT`, `LEFT-ARC`, `RIGHT-ARC`) to parse `"cats chase mice"`.
4. State why CRFs handle rich overlapping features (capitalization, suffixes, neighboring words) without violating independence assumptions.

---

## 4. Quick Revision Summary

- **HMM** = generative ($A, B$); **CRF** = discriminative (global $Z(x)$, arbitrary features).
- **Viterbi** uses `max` for the best tag path; the **Forward algorithm** uses `sum` for total observation probability $P(x)$.
- **CKY** requires **Chomsky Normal Form** and fills an upper-triangular DP table diagonally in $O(n^3 |G|)$.
- **Common exam pitfalls:** Multiplying tiny probabilities directly (always use log-space addition); confusing Viterbi `max` with Forward `sum`; applying CKY directly to grammars containing unary or ternary rules.

---

## 5. References & Further Reading

- [Stanford CS224N / SLP — HMMs, CRFs & Parsing](https://web.stanford.edu)
- [MIT OpenCourseWare — Natural Language Processing](https://ocw.mit.edu)
- [NPTEL — Syntactic Parsing & Sequence Labeling](https://nptel.ac.in)
