# Foundations of Text Processing and Morphology

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 4, Semester 7
> - **Subject:** `DAI701` — Natural Language Processing
> - **Unit:** Unit 1 — Text Processing and Morphology
> - **Topic:** Regex, tokenization (BPE/WordPiece), stemming vs. lemmatization, edit distance, n-gram language models
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Raw text must be normalized and segmented into discrete units before statistical or neural modeling. Classic pipelines apply regex cleaning, **tokenization**, stop-word handling, and morphological normalization (**stemming** strips affixes heuristically, e.g., `"studies" → "studi"`, whereas **lemmatization** maps words to valid dictionary roots using part-of-speech context, e.g., `"better" → "good"`).

Fixed word vocabularies fail on rare or unseen words (out-of-vocabulary, OOV). Modern NLP uses **subword tokenization**—notably **Byte-Pair Encoding (BPE)**—which starts from characters/bytes and iteratively merges the most frequent adjacent pair until reaching vocabulary size $V$. Frequent words stay whole; rare words decompose gracefully into meaningful subwords.

**$n$-gram language models** approximate sentence probability via the Markov assumption, conditioning each token only on the previous $n - 1$ tokens. **Laplace (add-1)** or **Kneser-Ney smoothing** prevents zero probabilities for unseen $n$-grams.

| Normalization Method | Mechanism | Example (`"running"`) | Output Valid Word? |
| :--- | :--- | :--- | :--- |
| Stemming (Porter) | Rule-based suffix stripping | `"run"` (`"studies"→"studi"`) | Not guaranteed |
| Lemmatization | Lexicon + POS analysis | `"run"` (`"was"→"be"`) | Yes |
| BPE Subword | Iterative frequency merges | `["run", "##ning"]` / `["run","ning"]` | Subword pieces |

```mermaid
flowchart LR
    R["Raw Corpus"] --> T["Pre-tokenize / Normalize"]
    T --> B["BPE Merge Table"]
    B --> I["Subword Token IDs"]
    I --> M["N-gram / Neural Model"]
```

---

## 2. Standard Formulas, Algorithms & Code

**Markov $n$-gram approximation** with **add-$k$ smoothing** over vocabulary size $V$:

$$P(w_1, \dots, w_m) \approx \prod_{i=1}^m P(w_i \mid w_{i-n+1}^{i-1}), \qquad P_{\text{add-}k}(w_i \mid w_{i-1}) = \frac{C(w_{i-1}, w_i) + k}{C(w_{i-1}) + kV}$$

**Levenshtein (minimum edit) distance** uses dynamic programming (insert/delete/substitute cost 1 each, or subst. 2 in Jurafsky convention):

$$D[i, j] = \min\big(D[i-1, j] + 1,\; D[i, j-1] + 1,\; D[i-1, j-1] + \mathbb{I}[s_i \ne t_j]\big)$$

```python
from collections import Counter

def bpe_one_merge(vocab):
    pairs = Counter()
    for word, freq in vocab.items():
        syms = word.split()
        for a, b in zip(syms, syms[1:]):
            pairs[(a, b)] += freq
    best = max(pairs, key=pairs.get)
    merged = "".join(best)
    target = " ".join(best)
    return {w.replace(target, merged): f for w, f in vocab.items()}, best

vocab = {"l o w </w>": 5, "l o w e r </w>": 2, "n e w </w>": 6}
vocab, pair = bpe_one_merge(vocab)
print("Merged:", pair, "->", vocab)
```

---

## 3. Original Worked Examples & Practice Questions

### Solved Example 1: One Step of BPE Merging
**Problem:** Given word frequencies `{"l o w": 5, "l o w e r": 2, "n e w": 6, "w i d e": 3}`, identify the first BPE merge.  
**Solution:** Count adjacent pairs:
- `(l, o)`: $5 + 2 = 7$
- `(o, w)`: $5 + 2 = 7$
- `(w, e)`: $2$
- `(e, r)`: $2$
- `(n, e)`: $6$, `(e, w)`: $6$
- `(w, i)`: $3$, `(i, d)`: $3$, `(d, e)`: $3$.
Highest frequency is **7**, tying `(l, o)` and `(o, w)`. Tie-breaking picks `(l, o) → lo`, updating `"l o w"` to `"lo w"` and `"l o w e r"` to `"lo w e r"`.

### Solved Example 2: Levenshtein Edit Distance
**Problem:** Compute minimum edit distance between `"cat"` and `"cuts"` (unit cost 1 per insert/delete/substitute).  
**Solution:** Align `c→c` (0), `a→u` (sub, +1), `t→t` (0), `ε→s` (ins, +1). Total edit distance = **`2`**.

### Practice Questions
1. Build the full DP table for Levenshtein distance between `"INTENTION"` and `"EXECUTION"` (substitution cost = 2).
2. A bigram corpus has $V = 1{,}000$, `C("data") = 50`, and `C("data", "leak") = 0`. Compare MLE vs. Laplace (add-1) probability for `P("leak" | "data")`.
3. Why does **add-1 smoothing** perform poorly on large vocabularies ($V = 50{,}000+$)?
4. Explain **inflectional** vs. **derivational** morphology with two English examples each.

---

## 4. Quick Revision Summary

- Stemming = fast heuristic affix cutting; Lemmatization = accurate dictionary root using POS.
- **BPE** solves OOV words by keeping frequent tokens whole and splitting rare words into frequent subwords.
- **Smoothing** reallocates probability mass from seen events to unseen $n$-grams; evaluate LMs with **perplexity** (lower is better).
- **Common exam pitfalls:** Forgetting boundary tokens (`<s>`, `</s>`) when counting bigrams; omitting $V$ in the denominator of Laplace smoothing; mixing substitution cost 1 vs. 2 in edit distance questions.

---

## 5. References & Further Reading

- [Stanford CS124 / CS224N — Speech & Language Processing Notes](https://web.stanford.edu)
- [MIT OpenCourseWare — Natural Language Processing](https://ocw.mit.edu)
- [NPTEL — Natural Language Processing](https://nptel.ac.in)
