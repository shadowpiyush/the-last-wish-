> **Course Metadata**
> - **Program:** B.Tech — Biochemical Engineering (`BC`)
> - **Year / Semester:** Year 4, Semester 7
> - **Subject:** `OBE-401` — Open Elective-II (Fundamentals of Enzyme Engineering)
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Immobilization Methods, Inhibition Kinetics, Internal/External Diffusion Limits, and Industrial Enzymes
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Process Overview

Enzyme engineering converts biocatalysts into robust industrial processes through kinetic characterization, immobilization onto reusable supports, and mitigation of mass-transfer resistances. Questions frequently ask you to match an immobilization chemistry to stability/activity trade-offs and to quantify effectiveness factor drops caused by pore diffusion.

```mermaid
flowchart LR
    A["Free Soluble Enzyme"] --> B["Carrier Binding (Adsorption / Covalent)"]
    A --> C["Entrapment (Alginate / Gel Matrix)"]
    A --> D["Cross-Linking (CLEAs / Glutaraldehyde)"]
    B --> E["Mass-Transfer Film + Pore Diffusion"]
    C --> E
    D --> E
    E --> F["Apparent Kinetics (K_m^app, V_max^app, eta)"]
```

| Immobilization Method | Bonding Nature | Activity Retention | Leakage Risk | Typical Support / Example |
| --- | --- | --- | --- | --- |
| **Physical Adsorption** | van der Waals / H-bond / ionic | High (mild) | High (pH/salt sensitive) | Activated carbon, silica, DEAE-cellulose |
| **Covalent Attachment** | Chemical amide/ester link | Moderate (active-site risk) | Very low | CNBr-activated agarose, epoxy resin |
| **Gel Entrapment** | Physical lattice cage | High | Low for large enzymes | Ca-alginate, polyacrylamide beads |
| **Cross-Linking (CLEA)** | Bifunctional reagent | Moderate | Negligible | Glutaraldehyde-linked enzyme aggregates |

**Industrial Enzyme Highlights:** *Glucose isomerase* (HFCS production), *proteases/lipases* (detergents), *$\alpha$-amylase & glucoamylase* (starch hydrolysis), *penicillin G acylase* (6-APA synthesis for $\beta$-lactams), and *lactase* (lactose-free dairy).

---

## 2. Key Equations & Theoretical Foundations

Free-enzyme **Michaelis-Menten kinetics** and its **Lineweaver-Burk** double-reciprocal linearization are:

$$v = \frac{V_{\max}[S]}{K_m + [S]}, \qquad \frac{1}{v} = \frac{K_m}{V_{\max}}\frac{1}{[S]} + \frac{1}{V_{\max}}$$

Under **reversible inhibition** with factor $\alpha = 1 + [I]/K_I$ and $\alpha' = 1 + [I]/K_I'$:
- *Competitive:* $K_m^{\text{app}} = \alpha K_m$, $V_{\max}$ unchanged.
- *Uncompetitive:* both $V_{\max}$ and $K_m$ divided by $\alpha'$.
- *Non-competitive (pure):* $V_{\max}^{\text{app}} = V_{\max}/\alpha$, $K_m$ unchanged.

For **external film diffusion** across mass-transfer coefficient $k_L$ onto an immobilized surface, the **Damköhler number** compares maximum reaction rate to film transport:

$$\text{Da} = \frac{V_{\max}'}{k_L [S_b]}$$

For **internal pore diffusion** inside a spherical biocatalyst bead of radius $R$ and effective diffusivity $D_{\text{eff}}$ (first-order regime, $[S] \ll K_m$), the **Thiele modulus ($\phi$)** and **effectiveness factor ($\eta$)** are:

$$\phi = \frac{R}{3}\sqrt{\frac{V_{\max}'}{D_{\text{eff}} K_m}}, \qquad \eta = \frac{1}{\phi}\left(\frac{1}{\tanh(3\phi)} - \frac{1}{3\phi}\right)$$

When $\phi \ll 0.3$, $\eta \to 1$ (reaction-limited). When $\phi > 3$, pore diffusion severely limits conversion ($\eta \approx 1/\phi$).

---

## 3. Original Worked Examples & Practice Numericals

### Example 1: Competitive Inhibition Effect on Reaction Rate
**Problem:** An enzyme displays $V_{\max} = 80\ \mu\text{mol/(L}\cdot\text{min)}$ and $K_m = 4\text{ mM}$. Calculate the initial velocity at $[S] = 12\text{ mM}$ (a) without inhibitor and (b) with a competitive inhibitor ($[I] = 6\text{ mM}$, $K_I = 3\text{ mM}$).

**Solution:**
1. **Uninhibited rate:**
   $$v = \frac{80 \times 12}{4 + 12} = \frac{960}{16} = 60\ \mu\text{mol/(L}\cdot\text{min)}$$
2. **With competitive inhibitor:**
   $$\alpha = 1 + \frac{6}{3} = 3 \implies K_m^{\text{app}} = 3 \times 4 = 12\text{ mM}$$
   $$v_I = \frac{80 \times 12}{12 + 12} = \frac{960}{24} = 40\ \mu\text{mol/(L}\cdot\text{min)}$$
Inhibition reduces velocity by $33.3\%$ at this substrate concentration, though high $[S]$ can outcompete $[I]$.

### Example 2: Internal Diffusion Effectiveness Factor in a Bead
**Problem:** Spherical alginate beads ($R = 0.1\text{ cm}$) entrap an enzyme with volumetric $V_{\max}' = 2 \times 10^{-6}\text{ mol/(cm}^3\cdot\text{s)}$, $K_m = 5 \times 10^{-6}\text{ mol/cm}^3$, and $D_{\text{eff}} = 1 \times 10^{-5}\text{ cm}^2/\text{s}$. Estimate $\phi$ and $\eta$ in the first-order regime.

**Solution:**
1. **Thiele modulus:**
   $$\phi = \frac{0.1}{3}\sqrt{\frac{2 \times 10^{-6}}{10^{-5} \times 5 \times 10^{-6}}} = \frac{0.1}{3}\sqrt{40{,}000} = \frac{0.1 \times 200}{3} = 6.67$$
2. **Effectiveness factor:** Since $3\phi = 20 \gg 1$, $\tanh(20) \approx 1.00$:
   $$\eta \approx \frac{1}{6.67}\left(1 - \frac{1}{20}\right) = 0.15 \times 0.95 = 0.143$$
Only $14.3\%$ of the bead's intrinsic catalytic capacity is utilized—reducing bead radius $R$ is the most direct remedy.

---

## 4. Quick Revision Summary — Exam Pitfalls & Practice Problems

**Common Exam Pitfalls:**
- **Lineweaver-Burk error weighting:** Taking $1/v$ magnifies measurement noise at low $[S]$; prefer Hanes-Woolf or nonlinear regression in research while knowing LB intercepts for exams.
- **Unit mismatch in $\phi$:** Ensure $V_{\max}'$ is expressed *per unit bead volume* ($\text{mol/(cm}^3\cdot\text{s)}$), not per unit reactor volume, and match length units with $D_{\text{eff}}$.
- **Partitioning vs. diffusion:** Charged supports shift local substrate or $\text{H}^+$ concentration near the active site, altering apparent $K_m$ and optimum pH even *without* diffusion limits.

**Practice Problems:**
1. On a Lineweaver-Burk plot, a slope increases while the $y$-intercept remains fixed after adding an inhibitor. Identify the inhibition type and justify mathematically.
2. In Example 2, if bead radius is halved to $R = 0.05\text{ cm}$, compute the new $\phi$ and approximate $\eta$.
3. Explain why **immobilized enzymes** often exhibit a higher apparent thermal stability ($T_{\text{opt}}$) than free enzymes.
4. Distinguish between **enzyme turnover number ($k_{\text{cat}}$)** and **catalytic efficiency ($k_{\text{cat}}/K_m$)** and state the diffusion-controlled upper limit of $k_{\text{cat}}/K_m$.

---

## 5. References & Further Reading
- [Chemistry LibreTexts — Enzyme Kinetics & Inhibition](https://chem.libretexts.org)
- [Biology LibreTexts — Enzymes & Immobilization](https://bio.libretexts.org)
- [NPTEL — Enzyme Technology & Engineering](https://nptel.ac.in)
- [MIT OpenCourseWare — Biological Engineering Kinetics](https://ocw.mit.edu)
