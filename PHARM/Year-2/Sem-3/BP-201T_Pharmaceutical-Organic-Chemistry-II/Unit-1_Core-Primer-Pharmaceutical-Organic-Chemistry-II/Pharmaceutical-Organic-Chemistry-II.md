# Pharmaceutical Organic Chemistry II

> **Course Metadata**
> - **Program:** B.Pharm — Bachelor of Pharmacy (`PHARM`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `BP-201T` — Pharmaceutical Organic Chemistry II
> - **Unit:** Unit 1 — Core Primer Pharmaceutical Organic Chemistry II
> - **Topic:** Benzene/aromaticity, electrophilic substitution, phenols/amines/acids, fats/oils constants, polynuclear hydrocarbons
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

**Benzene** ($\text{C}_6\text{H}_6$) owes its extraordinary stability (~152 kJ/mol resonance energy) to cyclic, planar, fully conjugated $sp^2$ overlap containing 6 $\pi$-electrons obeying **Hückel's rule** ($4n+2$ for $n=1$). Consequently, benzene undergoes **electrophilic aromatic substitution ($\text{S}_\text{E}\text{Ar}$)** rather than alkene-like addition: *nitration*, *sulfonation*, *halogenation*, and *Friedel–Crafts alkylation/acylation*.

```mermaid
flowchart LR
    B["Benzene Ring"] -->|"E+ (Slow, RDS)"| S["Arenium Ion (Sigma Complex)"]
    S -->|"-H+ (Fast Rearomatization)"| P["Substituted Benzene"]
```

Substituents dictate both **rate** and **orientation**:

| Substituent Class | Examples | Effect on Rate | Orientation |
| :--- | :--- | :--- | :--- |
| Strongly activating | $-\text{OH}, -\text{NH}_2, -\text{OR}$ | Activates strongly (resonance) | *ortho / para* |
| Weakly activating | $-\text{CH}_3, -\text{R}$ | Activates mildly (induction) | *ortho / para* |
| Halogens | $-\text{F}, -\text{Cl}, -\text{Br}, -\text{I}$ | **Deactivates** (inductive) | *ortho / para* (lone pair) |
| Deactivating | $-\text{NO}_2, -\text{CN}, -\text{COOH}, -\text{COR}$ | Deactivates strongly | *meta* |

- **Phenols** are more acidic than alcohols ($\text{p}K_a \approx 10$ vs $16$) due to phenoxide resonance delocalization; **aromatic amines** (aniline, $\text{p}K_b \approx 9.4$) are weaker bases than aliphatic amines because the nitrogen lone pair delocalizes into the ring. **Carboxylic acids** ($\text{p}K_a \approx 4$–$5$) form resonance-equivalent carboxylate anions stabilized further by electron-withdrawing substituents.
- **Polynuclear hydrocarbons** include *naphthalene* (10 $\pi$-e$^-$, C1 kinetic / C2 thermodynamic sulfonation), *anthracene*, and *phenanthrene* (14 $\pi$-e$^-$, reactive C9–C10 bond).
- **Analytical fat/oil constants** evaluate purity, chain length, unsaturation, and rancidity: *Acid Value* (free fatty acids), *Saponification Value* (inversely proportional to mean MW), *Iodine Value* (degree of unsaturation), *Ester Value* ($\text{SV} - \text{AV}$), and *Reichert–Meissl Value* (volatile water-soluble acids like butyric acid in butterfat).

## 2. Standard Formulas, Pathways & Relations

- **Hückel aromaticity criterion:** Cyclic, planar, continuous $p$-orbitals with $4n + 2$ $\pi$-electrons ($n = 0, 1, 2, \dots$).
- **Saponification Value (SV):**
  $$\text{SV} = \frac{(B - S) \times M_{\text{HCl}} \times 56.1}{W}\;\text{(mg KOH/g fat)}$$
- **Iodine Value (IV, Wijs method):**
  $$\text{IV} = \frac{(B - S) \times N_{\text{Na}_2\text{S}_2\text{O}_3} \times 12.69}{W}\;\text{(g I}_2\text{/100 g oil)}$$
- **Acid Value (AV) & Ester Value (EV):**
  $$\text{AV} = \frac{V_{\text{KOH}} \times N \times 56.1}{W}, \qquad \text{EV} = \text{SV} - \text{AV}$$

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Saponification Value of a Fat Sample
A $2.0\text{ g}$ fat sample is refluxed with $50.0\text{ mL}$ of $0.50\text{ M}$ alcoholic KOH. The blank requires $48.0\text{ mL}$ and the sample requires $34.0\text{ mL}$ of $0.50\text{ M}$ HCl. Calculate SV.

**Solution:**
$$\text{SV} = \frac{(48.0 - 34.0) \times 0.50 \times 56.1}{2.0} = \frac{14.0 \times 28.05}{2.0} = 196.4\text{ mg KOH/g fat}$$
(Consistent with typical long-chain triacylglycerols such as lard or palm oil.)

### Worked Example 2 — Iodine Value & Oil Classification
A $0.25\text{ g}$ oil sample analyzed by Wijs reagent gives blank titer $40.0\text{ mL}$ and sample titer $22.0\text{ mL}$ using $0.10\text{ N}$ $\text{Na}_2\text{S}_2\text{O}_3$. Determine IV and classify the oil.

**Solution:**
$$\text{IV} = \frac{(40.0 - 22.0) \times 0.10 \times 12.69}{0.25} = \frac{22.842}{0.25} = 91.4\text{ g I}_2\text{/100 g oil}$$
An IV of ~90 places it in the **non-drying to semi-drying** monounsaturated oil range (similar to olive/canola oil).

### Practice Questions
1. Explain why Friedel–Crafts alkylation fails on nitrobenzene and suffers from polyalkylation and carbocation rearrangements.
2. Arrange phenol, *p*-nitrophenol, *p*-cresol, and benzoic acid in increasing order of acidity and justify using resonance/induction.
3. Why does naphthalene undergo electrophilic substitution preferentially at C1 over C2 at low temperatures?
4. How does butterfat adulteration with vegetable oil affect the Reichert–Meissl value and iodine value?

## 4. Quick Revision Summary

- Acidity order: $\text{RCOOH} > \text{ArOH} > \text{H}_2\text{O} > \text{ROH}$.
- Basicity order (aqueous): aliphatic amine > $\text{NH}_3$ > aniline > amide.
- **Exam Pitfall:** Forgetting that halogens are *deactivating* yet *ortho/para*-directing (do not group them with activating groups).
- **Exam Pitfall:** In SV/IV titrations, confusing $(B - S)$ with $(S - B)$ produces negative values—blank titration volume is always greater than sample volume.

## 5. References & Further Reading

- [Chemistry LibreTexts — Organic Chemistry (Aromatics & Lipids)](https://chem.libretexts.org/Bookshelves/Organic_Chemistry)
- [MIT OpenCourseWare — 5.12 Organic Chemistry I](https://ocw.mit.edu/)
- [NPTEL — Organic Chemistry & Medicinal Chemistry Basics](https://nptel.ac.in/)
- [NCBI Bookshelf — PubChem Compound & Pharmaceutical Chemistry References](https://www.ncbi.nlm.nih.gov/books/)
