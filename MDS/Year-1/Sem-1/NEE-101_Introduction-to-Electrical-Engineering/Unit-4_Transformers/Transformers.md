# Transformers

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `NEE-101` — Introduction to Electrical Engineering
> - **Unit:** Unit 4 — Transformers
> - **Topic:** Faraday's law, ideal vs practical transformer, EMF equation, equivalent circuit, OC & SC tests, efficiency & voltage regulation, autotransformer basics
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A **transformer** is a static electromagnetic device that transfers AC electrical energy between magnetically coupled windings at constant frequency while stepping voltage up or down. It operates on **Faraday's law of electromagnetic induction** ($e = -N \frac{d\Phi}{dt}$): AC current in the primary creates an alternating core flux $\Phi(t)$ that links the secondary and induces a proportional EMF. Because there are no moving parts, well-designed power transformers routinely achieve efficiencies above $97\%$.

| Feature | Ideal Transformer | Practical Transformer |
| :--- | :--- | :--- |
| **Winding Resistance** | $R_1 = R_2 = 0$ | Finite copper loss ($I^2 R$) |
| **Core Permeability** | $\mu_r = \infty$ (zero magnetizing current) | Finite $\mu_r$; requires magnetizing current $I_m$ |
| **Leakage Flux** | Zero (perfect magnetic coupling) | Finite leakage reactances $X_1, X_2$ |
| **Core Losses** | Zero ($P_i = 0$) | Hysteresis + eddy-current loss ($I_w$ component) |
| **Efficiency** | $100\%$ | Typically $95\%\text{–}99\%$ |

**Equivalent Circuit & Testing:** Reflecting secondary parameters to the primary multiplies impedances by $1/K^2$ (where $K = N_2/N_1$). Rather than loading a large unit to full capacity, engineers extract all equivalent-circuit parameters safely from two low-power tests:
1. **Open-Circuit (OC) Test:** Performed on the **LV side** at rated voltage and frequency (HV open). Reads core loss $P_i \approx W_{\text{oc}}$ and shunt branch parameters $(R_0, X_0)$.
2. **Short-Circuit (SC) Test:** Performed on the **HV side** at reduced voltage producing rated current (LV shorted). Reads full-load copper loss $P_{cu} \approx W_{\text{sc}}$ and series impedance $(R_{01}, X_{01})$.

**Autotransformer:** Uses a *single* tapped winding shared electrically and magnetically between primary and secondary. For transformation ratios close to unity, it uses far less copper, exhibits lower losses, and achieves better regulation than a two-winding transformer—at the cost of losing electrical isolation.

```mermaid
flowchart LR
    A["Primary AC Supply (V1, f)"] --> B["Primary Series Impedance (R1 + jX1)"]
    B --> C["Shunt Core Branch (R0 || jX0)"]
    C --> D["Ideal Core (N1 : N2, Φm)"]
    D --> E["Secondary Series (R2 + jX2) → VL"]
```

---

## 2. Standard Formulas, Derivations & Worked Relations

- **EMF Equation Derivation:**
  With sinusoidal flux $\Phi(t) = \Phi_m \sin(\omega t)$, Faraday's law gives:
  $$e = -N \frac{d\Phi}{dt} = -N \omega \Phi_m \cos(\omega t) \implies E_m = 2\pi f N \Phi_m$$
  Dividing by $\sqrt{2}$ yields the RMS EMF equation:
  $$E_1 = 4.44 f N_1 \Phi_m, \qquad E_2 = 4.44 f N_2 \Phi_m, \qquad K = \frac{N_2}{N_1} = \frac{E_2}{E_1} \approx \frac{I_1}{I_2}$$
- **Referred Impedance & Test Equations:**
  $$R_{01} = R_1 + \frac{R_2}{K^2}, \qquad X_{01} = X_1 + \frac{X_2}{K^2}$$
  OC test: $W_{\text{oc}} = V_1 I_0 \cos\phi_0$, $R_0 = \frac{V_1}{I_0 \cos\phi_0}$, $X_0 = \frac{V_1}{I_0 \sin\phi_0}$.
  SC test: $Z_{\text{sc}} = \frac{V_{\text{sc}}}{I_{\text{sc}}}$, $R_{\text{eq}} = \frac{W_{\text{sc}}}{I_{\text{sc}}^2}$, $X_{\text{eq}} = \sqrt{Z_{\text{sc}}^2 - R_{\text{eq}}^2}$.
- **Efficiency & Voltage Regulation:**
  $$\eta = \frac{x \cdot S \cos\phi}{x \cdot S \cos\phi + P_i + x^2 P_{cu,\text{FL}}}$$
  where $x$ is the load fraction ($0 \le x \le 1$) and $S$ is the VA rating. Differentiating with respect to $x$ sets the maximum-efficiency condition:
  $$x^2 P_{cu,\text{FL}} = P_i \implies x_{\max} = \sqrt{\frac{P_i}{P_{cu,\text{FL}}}}$$
  $$\%\text{VR} \approx \frac{I_2 (R_{02}\cos\phi \pm X_{02}\sin\phi)}{V_{2,\text{rated}}} \times 100\%$$
  ($+$ for lagging PF, $-$ for leading PF; leading PF can give **negative** regulation.)
- **Autotransformer Copper Saving:** $\text{Fraction saved} \approx K_{\text{auto}} = \frac{V_{\text{low}}}{V_{\text{high}}}$ (relative to a two-winding transformer of equal kVA rating).

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — EMF Equation and Maximum Flux Density
A single-phase $2200/220\text{ V}$, $50\text{ Hz}$ step-down transformer has $50$ turns on its secondary winding and an effective core cross-sectional area of $0.02\text{ m}^2$. Calculate $N_1$, peak core flux $\Phi_m$, and peak flux density $B_m$.

**Solution:**
1. Transformation ratio: $K = \frac{220}{2200} = 0.1$, so $N_1 = \frac{N_2}{K} = \frac{50}{0.1} = 500$ turns.
2. Peak core flux from the secondary EMF equation:
   $$\Phi_m = \frac{E_2}{4.44 f N_2} = \frac{220}{4.44 \times 50 \times 50} = \frac{220}{11\,100} \approx 0.01982\text{ Wb} = 19.82\text{ mWb}$$
3. Peak flux density:
   $$B_m = \frac{\Phi_m}{A} = \frac{0.01982}{0.02} = 0.991\text{ T}$$

### Worked Example 2 — Efficiency and Maximum Efficiency Load
A $10\text{ kVA}$, $2000/200\text{ V}$, $50\text{ Hz}$ transformer gives $90\text{ W}$ in an OC test and $160\text{ W}$ in a full-load SC test. Find (a) full-load efficiency at $0.8$ lagging PF, (b) load kVA for maximum efficiency, and (c) maximum efficiency at $0.8$ lagging PF.

**Solution:**
1. **(a)** Full-load output at $0.8$ PF: $P_{\text{out}} = 10\,000 \times 0.8 = 8000\text{ W}$.
   Total loss $= P_i + P_{cu,\text{FL}} = 90 + 160 = 250\text{ W}$.
   $$\eta_{\text{FL}} = \frac{8000}{8000 + 250} = \frac{8000}{8250} \approx 96.97\%$$
2. **(b)** Load fraction for maximum efficiency:
   $$x_{\max} = \sqrt{\frac{90}{160}} = \sqrt{0.5625} = 0.75 \implies S_{\max\eta} = 0.75 \times 10 = 7.5\text{ kVA}$$
3. **(c)** At $x = 0.75$, $P_{\text{out}} = 7500 \times 0.8 = 6000\text{ W}$, and total loss $= 2 P_i = 180\text{ W}$:
   $$\eta_{\max} = \frac{6000}{6000 + 180} = \frac{6000}{6180} \approx 97.09\%$$

### Practice Questions
1. Explain why a DC voltage equal to rated AC voltage must **never** be applied to a transformer primary winding.
2. In an OC test, meters are connected on the LV side; in an SC test, on the HV side. Give the practical instrumentation reason for each choice.
3. For a $50\text{ kVA}$ transformer with $R_{02} = 0.02\,\Omega$ and $X_{02} = 0.06\,\Omega$ referred to the $250\text{ V}$ secondary, calculate percentage voltage regulation at full load for $0.8$ lagging and $0.8$ leading PF.
4. Distinguish between **ordinary efficiency** and **all-day efficiency**; why are distribution transformers designed for maximum efficiency around $50\%\text{–}60\%$ load?
5. Calculate the weight of copper saved when replacing a two-winding $400/300\text{ V}$ transformer with an autotransformer of equal kVA rating, and state its major safety limitation.

---

## 4. Quick Revision Summary

- Flux $\Phi_m$ stays nearly constant from no-load to full-load because supply voltage and frequency are fixed; therefore core loss $P_i$ is constant while copper loss scales as $x^2$.
- Maximum efficiency occurs when variable copper loss equals fixed iron loss ($P_{cu} = P_i$).
- **Common Exam Pitfalls:**
  - Defining $K = N_1/N_2$ in one formula and $N_2/N_1$ in the next; fix a single definition at the start of every problem.
  - Multiplying $P_i$ by $x^2$ instead of only multiplying $P_{cu,\text{FL}}$ by $x^2$.
  - Using the wrong sign for $\sin\phi$ in voltage regulation when PF is leading (leading PF subtracts $X_{02}\sin\phi$).
  - Forgetting that transformers do not transform DC or change AC frequency.

---

## 5. References & Further Reading

- All About Circuits — *Transformers*: https://www.allaboutcircuits.com/textbook/alternating-current/chpt-9/mutual-inductance-and-basic-operation/
- NPTEL — *Electrical Machines I (Transformers)*: https://nptel.ac.in/courses/108105131
- OpenStax — *University Physics Vol. 2 (Electromagnetic Induction)*: https://openstax.org/books/university-physics-volume-2/pages/13-introduction
- Engineering LibreTexts — *Electrical Machines and Transformers*: https://eng.libretexts.org/Bookshelves/Electrical_Engineering
