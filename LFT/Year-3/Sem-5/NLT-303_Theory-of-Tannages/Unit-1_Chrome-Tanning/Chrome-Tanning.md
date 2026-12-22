# Chrome Tanning Theory & Basicity

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NLT-303` — Theory of Tannages
> - **Unit:** Unit 1 — Chrome Tanning
> - **Topic:** $\text{Cr(III)}$ coordination chemistry, Basic Chromium Sulfate (BCS), Schorlemmer basicity, olation & oxolation, masking agents, basification, wet-blue stability
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Over $80\text{–}85\%$ of global leather is tanned with **trivalent chromium salts ($\text{Cr}^{3+}$)**, almost universally as **Basic Chromium Sulfate (BCS, ~25–26% $\text{Cr}_2\text{O}_3$, $33\%$ basicity)**. Chrome tanning creates light, soft, flexible, dyeable **"wet blue"** with exceptional hydrothermal stability ($T_s = 100\text{–}115^\circ\text{C}$, boil-proof) in just $6\text{–}12\text{ hours}$.

**Coordination Chemistry & Crosslinking Mechanism:** $\text{Cr}^{3+}$ is an octahedral $d^3$ transition-metal ion forming kinetically inert coordination complexes. In BCS, $\text{Cr}^{3+}$ complexes carry coordinated $\text{H}_2\text{O}$, $-\text{OH}$, and $\text{SO}_4^{2-}$ ligands. During **tanning**, ionized side-chain **carboxyl groups ($-\text{COO}^-$)** of aspartate and glutamate in collagen *displace* coordinated water/sulfate ligands, forming **multinuclear coordinate-covalent crosslinks** linking adjacent collagen chains.

**Schorlemmer Basicity:** Measures the percentage of the three primary chromium valences neutralized by hydroxyl ($-\text{OH}$) groups.
- *Low basicity ($0\text{–}20\%$):* Small, weakly cationic complexes; penetrate deeply and rapidly but fix weakly.
- *Standard BCS ($33\%$ basicity):* Optimal balance of penetration and affinity ($\text{Cr(OH)SO}_4$).
- *High basicity ($50\text{–}66\%$):* Large polymerized complexes via **olation** (bridging $-\text{OH}-$ groups) and **oxolation** (irreversible $-\text{O}-$ bridges upon aging/heating); strong fixation, risk of surface precipitation above $\text{pH } 4.2\text{–}4.5$.

**Masking & Basification Strategy:**
- *Penetration phase ($\text{pH } 2.8\text{–}3.0$):* Collagen carboxyls are mostly protonated ($-\text{COOH}$), minimizing premature surface binding so $\text{Cr}^{3+}$ diffuses through the full thickness.
- *Masking agents* (formate, acetate, phthalate, dicarboxylates): Displace $\text{H}_2\text{O}$ temporarily in the $\text{Cr}^{3+}$ sphere, shrinking net charge and delaying precipitation up to higher pH ($\sim 4.5\text{–}5.0$), producing smoother grain and higher exhaustion.
- *Basification ($\text{pH } 3.8\text{–}4.2$):* Slow addition of $\text{NaHCO}_3$ (or $\text{MgO}$ for self-basifying) simultaneously *deprotonates* collagen $-\text{COOH} \to -\text{COO}^-$ and *raises chrome basicity*, locking durable crosslinks in place.

```mermaid
flowchart LR
    P["Pickled Pelt (pH 2.8)"] --> C["Add 6-8% BCS (33% Basicity)"]
    C --> PEN["Penetration Phase (Low pH, Masking)"]
    PEN --> BAS["Basification (NaHCO3 / MgO -> pH 3.8-4.2)"]
    BAS --> OL["Olation + COO- Coordination Crosslinks"]
    OL --> WB["Wet Blue (Ts > 100 C, Boil Test Pass)"]
```

| Tanning Parameter | Low Value Effect | Optimal Range | Excess Value Risk |
| :--- | :--- | :--- | :--- |
| Basicity ($\%$ Schorlemmer) | Poor fixation, high Cr waste | $33\%$ (tan) $\to 45\text{–}50\%$ (fix) | Precipitation / drawn grain |
| Final Bath pH | Low exhaustion, $T_s < 95^\circ\text{C}$ | $3.8\text{–}4.2$ | Surface stains, chrome sludge |
| BCS Offer ($25\%\,\text{Cr}_2\text{O}_3$) | Incomplete boil test | $6\text{–}8\%$ on pelt weight | Stiff/harsh handle, high effluent Cr |
| Bath Temperature | Slow fixation | $25^\circ\text{C}$ start $\to 38\text{–}42^\circ\text{C}$ | Rapid surface olation, grain crack |

---

## 2. Standard Formulas & Governing Equations

- **Schorlemmer Basicity ($\%B$):**
  $$\%B = \frac{\text{Equivalents of OH}^- \text{ bound to Cr}}{\text{Total equivalents of Cr}} \times 100\% = \left(1 - \frac{\text{Equivalents of acid bound to Cr}}{\text{Total equivalents of Cr}}\right) \times 100\%$$
  For $\text{Cr}_2(\text{OH})_2(\text{SO}_4)_2$: 2 $\text{OH}^-$ per 2 $\text{Cr}^{3+}$ (6 valences) $\implies \%B = 2/6 \times 100 = 33.3\%$.
- **Cr$_2$O$_3$ Content & Chrome Exhaustion:**
  $$\%\text{Exhaustion} = \frac{\text{Cr}_2\text{O}_3\text{ offered} - \text{Cr}_2\text{O}_3\text{ in spent liquor}}{\text{Cr}_2\text{O}_3\text{ offered}} \times 100\%$$
- **One-Bath Sugar Reduction of Dichromate (BCS Preparation):**
  $$\text{Na}_2\text{Cr}_2\text{O}_7 + 2\text{H}_2\text{SO}_4 + \text{C}_6\text{H}_{12}\text{O}_6\text{ (glucose/molasses)} \longrightarrow 2\text{Cr(OH)SO}_4 + \text{Na}_2\text{SO}_4 + \text{CO}_2 + \text{org. acids}$$
- **Molecular Olation Bridge:**
  $$2\,[\text{Cr(H}_2\text{O)}_5\text{OH}]^{2+} \rightleftharpoons \left[\text{(H}_2\text{O)}_4\text{Cr}\begin{pmatrix}\text{OH}\\ \text{OH}\end{pmatrix}\text{Cr(H}_2\text{O)}_4\right]^{4+} + 2\text{H}_2\text{O}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Schorlemmer Basicity of a Tanning Liquor
Titration of a chrome liquor finds $1.50\text{ g Cr}_2\text{O}_3$ per $100\text{ mL}$ and $1.20\text{ g}$ bound $\text{H}_2\text{SO}_4$ equivalent per $100\text{ mL}$. Calculate its Schorlemmer basicity ($M_{\text{Cr}_2\text{O}_3} = 152.0$, $M_{\text{H}_2\text{SO}_4} = 98.08$).

**Solution:** Each mole of $\text{Cr}_2\text{O}_3$ contains $2\text{ mol Cr}^{3+} = 6\text{ equivalents}$. Each mole of $\text{H}_2\text{SO}_4$ provides $2\text{ equivalents}$.
- Cr equivalents $= \dfrac{1.50}{152.0} \times 6 = 0.05921\text{ eq}$
- Acid equivalents $= \dfrac{1.20}{98.08} \times 2 = 0.02447\text{ eq}$
$$\%B = \left(1 - \frac{0.02447}{0.05921}\right) \times 100\% = (1 - 0.4133) \times 100\% = \mathbf{58.7\%}$$
This is a **high-basicity** liquor suitable for late fixation, *not* initial penetration.

### Worked Example 2 — Actual $\text{Cr}_2\text{O}_3$ Offer & Exhaustion
A $500\text{ kg}$ pickled cow pelt drum receives $7.5\%$ BCS ($25\%\,\text{Cr}_2\text{O}_3$). Spent liquor ($400\text{ L}$) tests at $4.2\text{ g Cr}_2\text{O}_3\text{/L}$. Find `%` exhaustion and theoretical `% Cr2O3` fixed on pelt weight.

**Solution:**
- $\text{Cr}_2\text{O}_3$ offered $= 0.075 \times 500 \times 0.25 = 9.375\text{ kg}$.
- Residual $\text{Cr}_2\text{O}_3$ in effluent $= 400 \times 4.2 \times 10^{-3} = 1.680\text{ kg}$.
- Fixed $\text{Cr}_2\text{O}_3 = 9.375 - 1.680 = 7.695\text{ kg}$.
$$\%\text{Exhaustion} = \frac{7.695}{9.375} \times 100\% = \mathbf{82.1\%}, \qquad \text{Fixed on pelt} = \frac{7.695}{500} = 1.54\%$$

### Practice Questions
1. Explain why **$\text{Cr}^{3+}$** is a safe, essential tanning agent while **$\text{Cr}^{6+}$** (hexavalent chromium) is strictly banned/restricted under REACH and BIS standards.
2. Distinguish **olation** (reversible $-\text{OH}-$ bridge) from **oxolation** (irreversible $-\text{O}-$ bridge) and their impact on chrome liquor aging.
3. Why does **oxalate** mask chrome *too strongly* compared to **formate** or **acetate**, reducing final leather $T_s$?
4. Compare the **two-bath** historical process (toxic chromate/thiosulfate) with the modern **one-bath** BCS process.

---

## 4. Quick Revision Summary

- **Minimum wet-blue benchmark:** Dry leather should contain $\ge 3.0\text{–}3.5\%\text{ Cr}_2\text{O}_3$ and pass a **2-minute boiling-water test** ($<2\%$ shrinkage).
- **Environmental note:** Spent chrome liquor is recovered by **chrome recycling** or alkaline precipitation ($\text{MgO}/\text{NaOH}$ to $\text{pH } 8.5$) + re-dissolution in $\text{H}_2\text{SO}_4$.
- **Exam pitfalls:**
  - Using *Cr atomic weight* without multiplying by valence **3** (or $\text{Cr}_2\text{O}_3$ without multiplying by **6**) in basicity calculations.
  - Adding $\text{NaHCO}_3$ too fast during basification—triggers localized surface precipitation and harsh grain.
  - Confusing *masked chrome* with *higher-pH free base* (masking lowers charge without precipitating $\text{Cr(OH)}_3$).

---

## 5. References & Further Reading

- [Chemistry LibreTexts — Coordination Chemistry of Chromium(III)](https://chem.libretexts.org)
- [NPTEL — Mineral & Chrome Tanning Technology](https://nptel.ac.in)
- [BIS Standards — Basic Chromium Sulfate & Chrome-Tanned Leather](https://www.bis.gov.in)
- [NDLI — Leather Science & Chrome Tannage](https://ndl.iitkgp.ac.in)
