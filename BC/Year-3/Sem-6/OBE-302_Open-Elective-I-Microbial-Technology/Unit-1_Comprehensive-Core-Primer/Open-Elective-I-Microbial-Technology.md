> **Course Metadata**
> - **Program:** B.Tech — Biochemical Engineering (`BC`)
> - **Year / Semester:** Year 3, Semester 6
> - **Subject:** `OBE-302` — Open Elective-I (Microbial Technology)
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Media Formulation, Inoculum Train, SSF vs. SmF, Antibiotics & Organic Acids
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Process Overview

Industrial fermentation converts inexpensive agro-industrial substrates into high-value metabolites using balanced media, multi-stage aseptic inoculum expansion, and tailored reactor modes (submerged vs. solid-state). Lab courses (`NBE-308`) reinforce batch profiles of growth, pH shift, substrate depletion, and product titer.

```mermaid
flowchart LR
    A["Master Cell Bank / Slant"] --> B["Shake-Flask Seed Stages"]
    B --> C["Pilot Seed Fermenter (5-10% v/v)"]
    C --> D["Production Fermenter"]
    E["Balanced Medium (C:N, Trace, Antifoam)"] --> D
    D --> F["Primary Metabolites (Citric / Ethanol)"]
    D --> G["Secondary Metabolites (Penicillin)"]
```

| Feature | Submerged Fermentation (SmF) | Solid-State Fermentation (SSF) |
| --- | --- | --- |
| **Water Activity ($a_w$)** | Free flowing liquid ($a_w \approx 1.0$) | Moist solid matrix, minimal free water |
| **Typical Microorganisms** | Bacteria, yeasts, filamentous fungi | Filamentous fungi (*Aspergillus*, *Trichoderma*) |
| **Heat / Mass Transfer** | Uniform mixing & easy cooling | Poor conduction; hot spots & $\text{O}_2$ gradients |
| **Scale-Up & Control** | Straightforward pH/DO/feed control | Challenging sterile agitation & sampling |
| **Energy / Effluent** | High aeration power & large wastewater | Low effluent, high product concentration |

**Key Industrial Processes:**
- **Citric Acid (Primary):** *Aspergillus niger* on molasses at low $\text{pH} < 2.0$ with strict limitation of $\text{Mn}^{2+}$ and $\text{Fe}^{2+}$.
- **Penicillin G (Secondary):** *Penicillium chrysogenum* in fed-batch SmF; glucose fed slowly to prevent catabolite repression, phenylacetic acid added as side-chain precursor.
- **Lactic Acid:** *Lactobacillus* spp. with continuous $\text{CaCO}_3/\text{NaOH}$ neutralization to maintain $\text{pH} \approx 5.5$–$6.0$.

---

## 2. Key Equations & Theoretical Foundations

Product formation follows the **Luedeking-Piret model**, uniting growth-associated ($\alpha$) and non-growth-associated ($\beta$) synthesis:

$$\frac{dP}{dt} = \alpha \frac{dX}{dt} + \beta X$$

- **Primary metabolites** (ethanol, lactate): $\alpha > 0, \beta \approx 0$ (produced during exponential phase).
- **Secondary metabolites** (antibiotics, pigments): $\alpha \approx 0, \beta > 0$ (idiophase, post-growth stress).

For **media balancing**, required nitrogen source mass $m_N$ for a target $\text{C:N}$ mass ratio is derived from elemental mass fractions ($w_C$ in carbon source, $w_N$ in nitrogen source):

$$m_{\text{N-salt}} = \frac{m_C \cdot w_C}{(\text{C:N})_{\text{target}} \cdot w_N}$$

For a **multi-stage inoculum train** transferring constant volume fraction $f$ (typically $0.05$–$0.10$) across $n$ stages from seed volume $V_0$ to production fermenter $V_p$:

$$V_p = V_0 \left(\frac{1}{f}\right)^n \implies n = \frac{\ln(V_p / V_0)}{\ln(1/f)}$$

---

## 3. Original Worked Examples & Practice Numericals

### Example 1: Medium Formulation for Target C:N Ratio
**Problem:** Prepare $500\text{ L}$ of broth containing $30\text{ g/L}$ glucose ($40\%$ carbon by mass) with a $\text{C:N}$ mass ratio of $10:1$ using ammonium sulfate, $(\text{NH}_4)_2\text{SO}_4$ ($M = 132.14\text{ g/mol}$, $21.2\%$ N by mass). Find the mass and concentration of $(\text{NH}_4)_2\text{SO}_4$ needed.

**Solution:**
1. Glucose mass: $500\text{ L} \times 30\text{ g/L} = 15.0\text{ kg}$.
2. Carbon mass: $15.0 \times 0.40 = 6.0\text{ kg C}$.
3. Nitrogen required: $6.0 / 10 = 0.60\text{ kg N}$.
4. Salt mass:
   $$m_{(\text{NH}_4)_2\text{SO}_4} = \frac{0.60\text{ kg}}{0.212} = 2.83\text{ kg} \implies C = \frac{2830\text{ g}}{500\text{ L}} = 5.66\text{ g/L}$$

### Example 2: Inoculum Train Stage Sizing
**Problem:** A $10{,}000\text{ L}$ production fermenter requires a $5\%$ (v/v) inoculum at every transfer stage ($f = 0.05$). Trace the four upstream seed volumes working backward from production.

**Solution:**
Each upstream vessel holds $5\%$ of the next vessel ($1/20\times$ volume):
- **Stage 3 (Pilot seed):** $10{,}000 \times 0.05 = 500\text{ L}$
- **Stage 2 (Small seed tank):** $500 \times 0.05 = 25\text{ L}$
- **Stage 1 (Large flask):** $25 \times 0.05 = 1.25\text{ L}$
- **Stage 0 (Starter flask):** $1.25 \times 0.05 = 0.0625\text{ L} = 62.5\text{ mL}$

Overall volume expansion $= 20^4 = 160{,}000\times$ (check: $0.0625 \times 160{,}000 = 10{,}000\text{ L}$).

---

## 4. Quick Revision Summary — Exam Pitfalls & Practice Problems

**Common Exam Pitfalls:**
- **Confusing molar vs. mass C:N ratio:** Always verify whether a problem specifies $\text{g C/g N}$ or $\text{mol C/mol N}$ ($12:14$ atomic weight factor).
- **Skipping antifoam impact:** Silicone/vegetable antifoams knock down foam but lower $k_L a$ by coalescing bubbles—balance foaming vs. oxygen starvation.
- **Misclassifying citric acid:** Although triggered by stress/metal deficiency, citric acid accumulates during slowed growth and is a classic overflow **primary metabolite** (TCA cycle).

**Practice Problems:**
1. A fermentation has $\alpha = 1.8\text{ g P/g X}$, $\beta = 0.05\text{ g P/(g X}\cdot\text{h)}$, $X = 10\text{ g/L}$, and $\mu = 0.20\text{ h}^{-1}$. Compute $dP/dt$ and state which term dominates.
2. Explain the role of **phenylacetic acid** in penicillin G fermentation and why it must be fed incrementally rather than charged entirely at $t = 0$.
3. How many transfer stages at $10\%$ (v/v) inoculum are needed to scale from a $10\text{ mL}$ tube to a $1000\text{ L}$ tank?
4. Name three advantages of **defined (synthetic)** media over **complex** media (e.g., corn steep liquor, molasses) in industrial practice.

---

## 5. References & Further Reading
- [NPTEL — Fermentation Technology & Industrial Microbiology](https://nptel.ac.in)
- [Biology LibreTexts — Industrial Fermentation & Metabolism](https://bio.libretexts.org)
- [MIT OpenCourseWare — Biochemical Engineering](https://ocw.mit.edu)
- [NCBI Bookshelf — Industrial Antibiotics & Organic Acids](https://www.ncbi.nlm.nih.gov)
