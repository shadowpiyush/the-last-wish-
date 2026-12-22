# Recombinant DNA Technology and Genetic Engineering

> **Course Metadata**
> - **Program:** B.Tech — Biotechnology (`BT`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `BT-301` — Recombinant DNA Technology & Genetic Engineering
> - **Unit:** Unit 1 — Core Primer Recombinant DNA Technology
> - **Topic:** Restriction enzymes, cloning vectors, PCR, gene cloning, CRISPR-Cas9, ethics and biosafety
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Recombinant DNA (rDNA) technology assembles engineered DNA constructs from disparate sources for expression in host cells. **Type II restriction endonucleases** recognize short palindromic sequences (4–8 bp) and cleave phosphodiester bonds cleanly to generate cohesive ("sticky") overhangs or blunt ends. **DNA ligase** seals the nicks, while **alkaline phosphatase** dephosphorylates vector $5'$-ends to suppress self-ligation.

| Vector Type | Typical Insert Capacity | Primary Use |
| :--- | :--- | :--- |
| Plasmid (e.g., pUC19) | 0.1–10 kb | Routine cloning, blue–white screening (`lacZ` $\alpha$) |
| Bacteriophage $\lambda$ | 10–23 kb | Genomic DNA libraries |
| Cosmid | 30–45 kb | Mid-sized gene clusters |
| BAC / YAC | 100–300 kb / >1 Mb | Whole-genome mapping & sequencing |

**Polymerase Chain Reaction (PCR)** amplifies target loci exponentially in vitro through thermal cycling (denaturation at $94$–$95^\circ\text{C}$, primer annealing at $T_m - 5^\circ\text{C}$, extension at $72^\circ\text{C}$ via thermostable *Taq* or proofreading *Pfu* polymerase).

```mermaid
flowchart LR
    I["Digest Insert & Vector (RE)"] --> L["Ligate with T4 DNA Ligase"]
    L --> T["Transform E. coli Host"]
    T --> S["Select (Antibiotic + Blue-White)"]
    S --> V["Verify (PCR / Sequencing)"]
```

**CRISPR-Cas9** enables programmable genome editing: a 20-nt single-guide RNA (sgRNA) directs Cas9 next to a protospacer adjacent motif (PAM, `5'-NGG-3'` for *Sp*Cas9) to generate a blunt double-strand break (DSB). Repair proceeds either by error-prone **NHEJ** (gene knockouts/indels) or template-guided **HDR** (precise knock-in edits). Clinical and agricultural deployments operate under strict **biosafety levels (BSL-1 to BSL-4)**, institutional biosafety committees (IBSC/GEAC), and ethical prohibitions against unregulated germline edits.

## 2. Standard Formulas, Pathways & Relations

- **Expected cutting frequency** for a random palindromic recognition site of length $n$ (assuming 50% GC):
  $$P = \left(\frac{1}{4}\right)^n, \qquad \text{Avg. fragment size} = 4^n\text{ bp}$$
- **PCR product copy number** after $c$ cycles from $N_0$ copies (efficiency $0 < E \le 1$):
  $$N_c = N_0\,(1 + E)^c \quad (\text{ideal: } N_c = N_0 \cdot 2^c)$$
- **Wallace rule for short oligonucleotide $T_m$** (14–20 nt):
  $$T_m\,(^\circ\text{C}) = 2(\text{A}+\text{T}) + 4(\text{G}+\text{C})$$
- **Transformation efficiency:**
  $$\text{TE} = \frac{\text{Colony-forming units (CFU)}}{\mu\text{g plasmid DNA}}$$

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Restriction Fragment Estimation
`EcoRI` recognizes the 6-bp palindrome `5'-GAATTC-3'`. Estimate the average fragment length and expected number of fragments in a 4.6 Mb *E. coli* genome (assuming equal base frequencies).

**Solution:**
$$\text{Avg. fragment size} = 4^6 = 4096\text{ bp}$$
$$\text{Expected fragments} = \frac{4.6\times 10^6\text{ bp}}{4096\text{ bp}} \approx 1123\text{ fragments}$$

### Worked Example 2 — Real vs Ideal PCR Yield
A PCR reaction begins with $N_0 = 500$ copies of a target gene and runs for $c = 20$ cycles. Compare ideal yield ($E = 1.0$) against realistic yield at $E = 0.90$.

**Solution:**
- Ideal: $N_{20} = 500 \times 2^{20} = 500 \times 1,048,576 \approx 5.24 \times 10^8\text{ copies}$.
- Actual: $N_{20} = 500 \times (1.90)^{20} = 500 \times 3.76\times 10^5 \approx 1.88 \times 10^8\text{ copies}$.
Even a 10% efficiency loss per cycle cuts final yield by nearly two-thirds.

### Practice Questions
1. Why do sticky-end ligations proceed far more efficiently than blunt-end ligations?
2. On X-gal/IPTG plates containing ampicillin, explain why white colonies carry recombinant plasmids while blue colonies hold empty re-ligated vectors.
3. Contrast NHEJ and HDR repair outcomes following a Cas9-induced double-strand break.
4. State two key biosafety measures distinguishing BSL-2 from BSL-1 recombinant work and explain off-target risks in gene editing.

## 4. Quick Revision Summary

- Essential plasmid features: `ori` (origin of replication), selectable marker (`ampR`), and MCS inside a reporter (`lacZ'`).
- *Taq* polymerase lacks $3'\to 5'$ proofreading exonuclease activity (adds $3'$-A overhangs); use *Pfu*/Q5 for high-fidelity cloning.
- **Exam Pitfall:** Applying the Wallace rule to long primers (>25 nt) or ignoring salt concentration gives inaccurate $T_m$ estimates.
- **Exam Pitfall:** Confusing Type I/III enzymes (cut randomly away from recognition site) with Type II enzymes used in molecular cloning.

## 5. References & Further Reading

- [OpenStax Biology 2e — Biotechnology and Genomics](https://openstax.org/books/biology-2e/pages/17-introduction)
- [Biology LibreTexts — Recombinant DNA & CRISPR](https://bio.libretexts.org/Bookshelves/Biotechnology)
- [NPTEL — Genetic Engineering & Molecular Biology](https://nptel.ac.in/)
- [NCBI Bookshelf — Molecular Cloning & Gene Editing Primers](https://www.ncbi.nlm.nih.gov/books/)
