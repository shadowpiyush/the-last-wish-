# Liquid-Liquid Extraction and Leaching

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NCT-307` — Mass Transfer Operations
> - **Unit:** Unit 4 — Liquid-Liquid Extraction and Leaching
> - **Topic:** Ternary phase diagrams, tie lines, plait point, distribution coefficient, cross/counter-current stages, solid–liquid leaching
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

**Liquid–Liquid Extraction (LLE)** transfers a dissolved solute (C) from a carrier liquid (A) into a partially or completely immiscible solvent (B). It outperforms distillation when components are heat-sensitive, form azeotropes, or have very close boiling points ($\alpha \approx 1$).

**Ternary Phase Diagrams:** Equilateral or right-triangular plots represent mixtures of A (carrier), B (solvent), and C (solute). Inside the **binodal (solubility) dome**, a mixture splits spontaneously into a solvent-rich **extract** ($E$) and a carrier-rich **raffinate** ($R$) linked by an equilibrium **tie line**. As solute concentration climbs, the extract and raffinate compositions converge at the **plait point** ($P$), where separation vanishes ($K_D = 1$). Effective solvents maximize the **selectivity** ($\beta > 1$) and keep the tie-line area wide.

**Stagewise Contacting Schemes:**
- *Single-stage:* Simple mixing and settling; solvent usage is high for deep extraction.
- *Multistage crosscurrent:* Raffinate passes through sequential stages receiving fresh solvent at each stage—dramatically improves recovery for the same total solvent mass.
- *Multistage countercurrent:* Feed and solvent flow oppositely; yields the highest recovery per unit solvent (graphical Hunter-Nash method uses difference point $\Delta$ on ternary diagrams, or straight operating lines on $Y$-$X$ plots when A and B are immiscible).

**Solid–Liquid Extraction (Leaching):** Removes soluble constituents from solid matrices (e.g., oilseed extraction, copper ore hydrometallurgy). Equilibrium assumes the *overflow* (clear liquid extract) and *underflow* (adhering solution in wet solids) share identical solute concentration, modeled on Ponchon-type solvent–solute–inert diagrams with constant or variable underflow.

```mermaid
flowchart LR
    A["Solute Extraction"] --> B["Liquid-Liquid Extraction (LLE)"]
    A --> C["Solid-Liquid Leaching"]
    B --> B1["Ternary Diagram: Binodal Curve & Plait Point"]
    B --> B2["Immiscible Case: Linear K_D & Kremser"]
    B2 --> D1["Single Stage"]
    B2 --> D2["Crosscurrent (Fresh Solvent Splits)"]
    B2 --> D3["Countercurrent (Best Recovery)"]
    C --> C1["Overflow (Extract) vs Underflow (Slurry)"]
```

| Solvent Selection Criterion | Desirable Property |
| :--- | :--- |
| Selectivity ($\beta$) | $\beta = \dfrac{(x_C/x_B)_E}{(x_C/x_A)_R} \gg 1$ |
| Distribution coefficient ($K_D$) | Large $K_D = y_C / x_C$ minimizes solvent rate |
| Insolubility & density gap | Low miscibility with A; large $\Delta\rho$ speeds settling |
| Recoverability | Easy downstream stripping/distillation from extract |

---

## 2. Standard Formulas & Governing Equations

- **Lever-Arm Mixing Rule (ternary diagram, feed $F$ + solvent $S \to M = E + R$):**
  $$F + S = M = E + R, \qquad \frac{E}{R} = \frac{\overline{MR}}{\overline{ME}}$$
- **Immiscible-Solvent Distribution Law (dilute solute, $K = y/x$):**
  $$\text{Extraction factor: } E_{\text{fac}} = \frac{K S}{A}$$
- **Single-Stage & Equal-Split $N$-Stage Crosscurrent (pure solvent, $y_s = 0$):**
  $$w_1 = \frac{w_0}{1 + K S / A}, \qquad w_N = w_0 \left(\frac{1}{1 + K S_{\text{stage}}/A}\right)^N$$
- **Countercurrent $N$-Stage Extraction (pure solvent, $y_{N+1} = 0$, $E_{\text{fac}} \ne 1$):**
  $$\frac{w_N}{w_0} = \frac{E_{\text{fac}} - 1}{E_{\text{fac}}^{N+1} - 1}$$
- **Minimum Solvent Rate (immiscible countercurrent):**
  $$\left(\frac{S}{A}\right)_{\min} = \frac{w_0 - w_N}{K w_0 - y_{N+1}}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Single-Stage vs. Crosscurrent Extraction
A dilute carrier stream ($A = 100\text{ kg}$ holding $w_0 = 0.08\text{ kg solute/kg A}$) is contacted with a total of $S_{\text{total}} = 80\text{ kg}$ pure immiscible solvent B ($K = 2.5$). Compare solute remaining in the raffinate for (a) one stage using $80\text{ kg}$ B, and (b) two crosscurrent stages using $40\text{ kg}$ B each.

**Solution:**
- (a) Single stage ($K S / A = 2.5 \times 80/100 = 2.0$):
  $$w_1 = \frac{0.08}{1 + 2.0} = 0.0267\text{ kg/kg A} \implies 66.7\%\text{ removed}$$
- (b) Two equal crosscurrent stages ($K S_i / A = 2.5 \times 40/100 = 1.0$ per stage):
  $$w_2 = 0.08 \left(\frac{1}{1 + 1.0}\right)^2 = 0.0200\text{ kg/kg A} \implies 75.0\%\text{ removed}$$
Splitting the exact same solvent across two crosscurrent contacts boosts recovery by $8.3$ percentage points.

### Worked Example 2 — Countercurrent Stage Count
Using the same feed ($A = 100\text{ kg/h}$, $w_0 = 0.08$), solvent ($S = 80\text{ kg/h}$, $y_{N+1} = 0$), and $K = 2.5$, find the number of ideal **countercurrent** stages required to achieve $90\%$ solute removal ($w_N / w_0 = 0.10$).

**Solution:** Extraction factor $E_{\text{fac}} = K S / A = 2.5 \times 0.8 = 2.0$:
$$0.10 = \frac{2.0 - 1}{2.0^{N+1} - 1} \implies 2^{N+1} - 1 = 10 \implies 2^{N+1} = 11$$
$$N + 1 = \frac{\ln(11)}{\ln(2)} = 3.46 \implies N = 2.46 \approx \mathbf{3\text{ ideal countercurrent stages}}$$
(With 3 ideal stages, actual removal reaches $1 - 1/15 = 93.3\%$.)

### Practice Questions
1. Explain why liquid–liquid extraction becomes impossible if the overall mixing point $M$ falls *outside* the binodal dome or exactly on the plait point.
2. Distinguish between Type I (one partially miscible pair) and Type II (two partially miscible pairs) ternary extraction systems.
3. Describe the difference between *constant underflow* and *variable underflow* assumptions in continuous countercurrent leaching, and give an industrial example of leaching.
4. For the extraction in Worked Example 2, compute the minimum solvent rate $S_{\min}$ required for $90\%$ removal.

---

## 4. Quick Revision Summary

- **Ranking extraction efficiency (equal total solvent):** Countercurrent $>$ Crosscurrent $>$ Single-stage.
- **Role of extraction:** LLE always produces an *extract* that must still undergo solvent recovery (usually distillation or evaporation); never skip checking downstream separation costs.
- **Exam pitfalls:**
  - Applying immiscible-solvent linear equations when carrier A and solvent B exhibit significant mutual solubility (use the ternary diagram!).
  - Mixing **mass-ratio** coordinates ($w_C = m_C/m_A$) with **mass-fraction** coordinates ($x_C = m_C/m_{\text{total}}$).
  - Forgetting that the **plait point** is *not* necessarily the geometric peak (highest solute point) of the binodal curve!

---

## 5. References & Further Reading

- [Engineering LibreTexts — Liquid-Liquid Extraction & Leaching](https://eng.libretexts.org)
- [Chemistry LibreTexts — Ternary Phase Diagrams](https://chem.libretexts.org)
- [NPTEL — Extraction and Leaching Operations](https://nptel.ac.in)
- [National Digital Library of India (NDLI) — Mass Transfer II](https://ndl.iitkgp.ac.in)
