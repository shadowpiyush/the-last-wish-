# Protein Chemistry & Types of Proteins

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NLT-201` — Leather Microscopy & Skin Proteins
> - **Unit:** Unit 3 — Protein Chemistry and Types
> - **Topic:** Amino acids, zwitterion & isoelectric point ($pI$), peptide bond resonance, structural levels ($1^\circ\text{–}4^\circ$), fibrous vs. globular proteins, hide proteins (keratin, elastin, reticulin, albumins)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Proteins are linear condensation polymers of $\alpha$-amino acids linked by **peptide bonds** ($-\text{CO–NH}-$). Understanding their acid–base chemistry explains virtually every beamhouse and tanning equilibrium—because hide protein swelling, dye uptake, and chrome fixation all depend on the net charge relative to the **isoelectric point ($pI$)**.

**Zwitterions & Charge Behavior:** Every amino acid contains an acidic $-\text{COOH}$ and a basic $-\text{NH}_2$ group. At its $pI$, positive and negative charges cancel (zero net charge; **minimum water solubility, minimum osmotic swelling**). Below $pI$ (acidic pickling), side chains protonate ($-\text{NH}_3^+, -\text{COOH} \implies$ **cationic**). Above $pI$ (alkaline liming), they deprotonate ($-\text{NH}_2, -\text{COO}^- \implies$ **anionic**).

**Four Levels of Protein Structure:**
- *Primary ($1^\circ$):* Linear amino-acid sequence held by covalent **peptide bonds** (partial double-bond character from resonance $\implies$ planar, rigid *trans* configuration).
- *Secondary ($2^\circ$):* Local regular folds ($\alpha$-helix, $\beta$-pleated sheet, collagen helix) stabilized by **backbone H-bonds**.
- *Tertiary ($3^\circ$):* Full 3D folding of one chain via hydrophobic collapse, salt bridges, H-bonds, and covalent **disulfide bonds ($\text{–S–S–}$)**.
- *Quaternary ($4^\circ$):* Multi-subunit assembly (e.g., three $\alpha$-chains in tropocollagen).

**Classification of Hide/Skin Proteins:**
- *Fibrous (insoluble, structural):* **Collagen** (leather substance, zero cystine), **Keratin** (hair/epidermis, high cystine $\text{–S–S–}$ broken by $\text{Na}_2\text{S}$ in liming), **Elastin** (yellow grain resilience, desmosine crosslinks), **Reticulin**.
- *Globular (soluble, non-leather):* **Albumins** (water-soluble, removed in soaking), **Globulins** (dilute salt-soluble, removed by brine/soak), **Mucins/Proteoglycans** (ground substance, removed in liming/bating).

```mermaid
flowchart LR
    P["Hide / Skin Proteins"] --> F["Fibrous (Insoluble)"]
    P --> G["Globular (Soluble)"]
    F --> C["Collagen: Preserved & Tanned"]
    F --> K["Keratin: Cystine S-S, Removed in Liming"]
    F --> E["Elastin / Reticulin: Grain Elasticity"]
    G --> A["Albumins & Globulins: Removed in Soaking"]
    G --> M["Mucins / Proteoglycans: Removed in Bating"]
```

| Protein | Class | Key Amino Acid / Bond | Removal / Fate in Tannery |
| :--- | :--- | :--- | :--- |
| Collagen | Fibrous | Gly-X-Y; Hyp, Pro | Retained & crosslinked into leather |
| Keratin | Fibrous | High cystine ($-\text{S–S}-$) | Cleaved & dissolved by $\text{Na}_2\text{S}$ / lime |
| Elastin | Fibrous | Desmosine, Val, Ala | Partially digested in bating |
| Albumin / Globulin | Globular | Hydrophilic surface | Washed out in soaking & fleshing |

---

## 2. Standard Formulas & Governing Equations

- **Isoelectric Point ($pI$):**
  - Neutral side chain: $pI = \dfrac{pK_{a1} + pK_{a2}}{2}$
  - Acidic side chain (e.g., Asp, Glu): $pI = \dfrac{pK_{a1} + pK_{aR}}{2}$
  - Basic side chain (e.g., Lys, Arg): $pI = \dfrac{pK_{aR} + pK_{a2}}{2}$
- **Henderson–Hasselbalch Equation (Side-Chain Ionization):**
  $$\text{pH} = pK_a + \log_{10}\frac{[\text{A}^-]}{[\text{HA}]}$$
- **Kjeldahl Protein / Hide Substance Estimation:**
  $$\%\text{Protein} = \%\text{N} \times F \quad (F = 6.25 \text{ general};\; F = 5.62 \text{ leather collagen})$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Isoelectric Point of Glutamic Acid vs. Lysine
Compute $pI$ for glutamic acid ($pK_{a1} = 2.19$, $pK_{aR} = 4.25$, $pK_{a2} = 9.67$) and lysine ($pK_{a1} = 2.18$, $pK_{a2} = 8.95$, $pK_{aR} = 10.53$).

**Solution:**
- Glutamic acid (acidic; neutral zwitterion sits between $pK_{a1}$ and $pK_{aR}$):
  $$pI_{\text{Glu}} = \frac{2.19 + 4.25}{2} = 3.22$$
- Lysine (basic; neutral zwitterion sits between $pK_{a2}$ and $pK_{aR}$):
  $$pI_{\text{Lys}} = \frac{8.95 + 10.53}{2} = 9.74$$

### Worked Example 2 — Fraction of Deprotonated Carboxyls at Tannage pH
Aspartate side chains have $pK_{aR} = 3.90$. Calculate the percentage present as reactive $-\text{COO}^-$ ligands (needed to coordinate $\text{Cr}^{3+}$) at $\text{pH } 2.90$ vs. $\text{pH } 4.20$.

**Solution:** Using $\dfrac{[\text{COO}^-]}{[\text{COOH}]} = 10^{\text{pH} - pK_a}$:
- At $\text{pH } 2.90$ (pickle): ratio $= 10^{-1.0} = 0.10 \implies \dfrac{0.10}{1.10} = \mathbf{9.1\%}$ ionized (limits premature surface binding).
- At $\text{pH } 4.20$ (basification): ratio $= 10^{+0.30} = 2.00 \implies \dfrac{2.00}{3.00} = \mathbf{66.7\%}$ ionized (drives strong chrome fixation!).

### Practice Questions
1. Explain why keratin is resistant to weak acids and enzymes, yet rapidly solubilizes in alkaline $\text{Na}_2\text{S}$.
2. Why does the peptide bond fail to rotate freely around the $\text{C–N}$ axis? Illustrate the two resonance forms.
3. Differentiate *denaturation* (loss of $2^\circ/3^\circ/4^\circ$ structure) from *hydrolysis* (cleavage of $1^\circ$ peptide bonds) with tannery examples.
4. Why is the Kjeldahl conversion factor lower for leather collagen ($5.62$) than for typical food proteins ($6.25$)?

---

## 4. Quick Revision Summary

- **Net charge rule:** $\text{pH} < pI \implies$ **positive**; $\text{pH} = pI \implies$ **neutral**; $\text{pH} > pI \implies$ **negative**.
- **Colorimetric ID tests:** Biuret ($\ge 2$ peptide bonds $\to$ violet); Ninhydrin ($\alpha$-amino acids $\to$ purple; proline $\to$ yellow); Xanthoproteic (aromatic rings $\to$ yellow).
- **Exam pitfalls:**
  - Averaging all three $pK_a$ values to compute $pI$ (always average only the *two* flanking the neutral species).
  - Assuming **collagen** contains significant disulfide crosslinks (it contains virtually no cystine—unlike keratin!).
  - Using $F = 6.25$ instead of $5.62$ for pure hide substance analysis.

---

## 5. References & Further Reading

- [Chemistry LibreTexts — Amino Acids, Peptides & Proteins](https://chem.libretexts.org)
- [Biology LibreTexts — Levels of Protein Structure](https://bio.libretexts.org)
- [NCBI Bookshelf — Biochemistry of Connective Tissue Proteins](https://www.ncbi.nlm.nih.gov)
- [NPTEL — Protein Chemistry & Enzymology](https://nptel.ac.in)
