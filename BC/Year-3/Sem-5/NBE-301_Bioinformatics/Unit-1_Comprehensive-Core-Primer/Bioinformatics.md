> **Course Metadata**
> - **Program:** B.Tech — Biochemical Engineering (`BC`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NBE-301` — Bioinformatics
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Sequence Formats (FASTA/GenBank), BLAST, Dynamic Programming Alignments, Phylogenetics & AlphaFold Overview
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Process Overview

Bioinformatics translates biological sequences into structural, functional, and evolutionary insight using databases and algorithmic scoring. Exams focus on file-format parsing, distinguishing global vs. local dynamic programming, interpreting BLAST statistics, and reading phylogenetic trees alongside modern deep-learning structure prediction.

```mermaid
flowchart LR
    A["Raw Sequence (FASTA / GenBank)"] --> B["Database Search (BLAST Heuristic)"]
    A --> C["Pairwise Dynamic Programming"]
    C --> D["Global: Needleman-Wunsch"]
    C --> E["Local: Smith-Waterman"]
    B --> F["Multiple Sequence Alignment (MSA)"]
    F --> G["Phylogenetic Tree (NJ / ML)"]
    F --> H["Structure Prediction (AlphaFold)"]
```

| Method / Tool | Scope & Purpose | Core Algorithm / Input | Scoring / Confidence Output | Key Exam Distinction |
| --- | --- | --- | --- | --- |
| **FASTA / GenBank** | Sequence storage | `>header` + raw letters (FASTA); annotated features + sequence (GenBank) | Metadata & accession IDs | FASTA is minimal; GenBank embeds CDS, exons, citations |
| **Needleman-Wunsch** | Global pairwise alignment | Dynamic programming across full lengths | End-to-end optimal score; negative scores allowed | Best for homologous genes of similar length |
| **Smith-Waterman** | Local pairwise alignment | DP with floor clamped at `0` | Highest-scoring conserved motif | Identifies shared domains in dissimilar proteins |
| **BLAST** | Fast database similarity search | Seed-and-extend heuristic ($k$-mer hits) | Bit score $S'$ & expect value $E$ | Sacrifices guaranteed optimality for speed |
| **Phylogenetics (UPGMA / NJ / ML)** | Evolutionary inference | Distance matrix or character likelihood | Branch lengths & bootstrap % | UPGMA assumes molecular clock; NJ does not |
| **AlphaFold (Evoformer)** | 3D protein structure prediction | MSA + pairwise residue templates + neural network | `pLDDT` (0–100) & `PAE` matrix | Predicts fold accurately; weaker on disordered loops |

---

## 2. Key Equations & Theoretical Foundations

In **Needleman-Wunsch** (global alignment) with match/mismatch score $s(a_i, b_j)$ and linear gap penalty $g < 0$, cell $(i,j)$ of the scoring matrix $F$ satisfies:

$$F(i,j) = \max \begin{cases} F(i-1, j-1) + s(a_i, b_j) \\ F(i-1, j) + g \\ F(i, j-1) + g \end{cases}$$

with boundary initializations $F(i,0) = i \cdot g$ and $F(0,j) = j \cdot g$.

In **Smith-Waterman** (local alignment), boundary rows/columns are initialized to $0$ and every entry is non-negative:

$$H(i,j) = \max \begin{cases} 0 \\ H(i-1, j-1) + s(a_i, b_j) \\ H(i-1, j) + g \\ H(i, j-1) + g \end{cases}$$

For **BLAST** searches against a database of total length $N$ with query length $m$, the **Expect value ($E$-value)** quantifies how many hits of normalized **bit score $S'$** would appear purely by chance (using Karlin-Altschul parameters $\lambda, K$):

$$S' = \frac{\lambda S - \ln K}{\ln 2}, \qquad E = K m N e^{-\lambda S} = m N \cdot 2^{-S'}$$

Lower $E$-values indicate stronger statistical evidence of homology (typically $E < 10^{-5}$ for strong hits). For **substitution matrices**, PAM derives from *closely related* global alignments extrapolated outward (higher PAM = greater divergence), whereas BLOSUM derives from *conserved local blocks* (lower BLOSUM number, e.g., BLOSUM45, handles greater divergence).

---

## 3. Original Worked Examples & Practice Numericals

### Example 1: Needleman-Wunsch Global Alignment Score
**Problem:** Align `ACG` and `ATG` using match $= +1$, mismatch $= -1$, and linear gap penalty $g = -2$. Fill the DP matrix and state the optimal score and alignment.

**Solution:**
Initialize row 0 and column 0 with multiples of $-2$:

|   | `-` | `A` | `T` | `G` |
| --- | :---: | :---: | :---: | :---: |
| **`-`** | `0` | `-2` | `-4` | `-6` |
| **`A`** | `-2` | `1` | `-1` | `-3` |
| **`C`** | `-4` | `-1` | `0` | `-2` |
| **`G`** | `-6` | `-3` | `-2` | `1` |

Sample cell checks:
- $F(1,1) = \max(0+1,\ -2-2,\ -2-2) = 1$ (diagonal `A`/`A`).
- $F(2,2) = \max(1-1,\ -1-2,\ -1-2) = 0$ (diagonal `C`/`T`).
- $F(3,3) = \max(0+1,\ -2-2,\ -2-2) = 1$ (diagonal `G`/`G`).

**Traceback:** From $(3,3)$ diagonally to $(0,0)$ gives optimal global alignment `ACG` vs `ATG` with score **$+1$**.

### Example 2: Interpreting a BLAST $E$-Value
**Problem:** A query of length $m = 256$ residues searches a database totaling $N = 10^6$ residues and returns a hit with bit score $S' = 40$. Compute the $E$-value and assess significance.

**Solution:**
1. Compute search space: $m N = 256 \times 10^6 = 2.56 \times 10^8$.
2. Evaluate $2^{40} = (2^{10})^4 = 1024^4 \approx 1.0995 \times 10^{12}$.
3. Apply $E = m N \cdot 2^{-S'}$:
   $$E = \frac{2.56 \times 10^8}{1.0995 \times 10^{12}} \approx 2.33 \times 10^{-4}$$
Because $E \ll 1$ (less than 1 expected false positive in ~4,300 similar searches), the hit is statistically significant.

---

## 4. Quick Revision Summary — Exam Pitfalls & Practice Problems

**Common Exam Pitfalls:**
- **PAM vs. BLOSUM directionality:** Higher **PAM** (e.g., PAM250) means *more divergent* sequences; higher **BLOSUM** (e.g., BLOSUM80) means *more closely related* sequences.
- **Identity vs. homology:** Sequence identity is a *measurement* (%); homology is a binary evolutionary conclusion (shared ancestry).
- **AlphaFold `pLDDT` misreading:** A low `pLDDT` ($<50$) often signals an intrinsically disordered region rather than a software error.

**Practice Problems:**
1. Using match $+2$, mismatch $-1$, gap $-2$, compute the **Smith-Waterman** maximum local score for `ACGT` vs `TGAC`.
2. Double the database size $N$ while keeping $S'$ constant: how does the BLAST $E$-value change?
3. Explain why **Affine gap penalties** ($g_{\text{open}} + L \cdot g_{\text{ext}}$) model biological indels better than linear gap penalties.
4. Distinguish between **orthologs** and **paralogs** and state which is safer for cross-species function transfer.

---

## 5. References & Further Reading
- [NCBI — BLAST Documentation & GenBank Format Guide](https://www.ncbi.nlm.nih.gov)
- [LibreTexts Biology — Bioinformatics & Sequence Alignment](https://bio.libretexts.org)
- [NPTEL — Bioinformatics Algorithms & Applications](https://nptel.ac.in)
- [MIT OpenCourseWare — Computational Biology](https://ocw.mit.edu)
