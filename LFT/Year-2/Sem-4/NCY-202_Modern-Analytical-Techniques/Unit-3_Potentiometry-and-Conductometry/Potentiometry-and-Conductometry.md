# Potentiometry and Conductometry

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `NCY-202` — Modern Analytical Techniques
> - **Unit:** Unit 3 — Potentiometry and Conductometry
> - **Topic:** Indicator & reference electrodes, Nernst equation, potentiometric titration curves (1st/2nd derivative), Kohlrausch's law, conductometric titrations
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Electroanalytical methods convert chemical composition directly into measurable electrical signals without requiring visual colour indicators—making them indispensable for **turbid, coloured, or dark tannery liquors** (such as vegetable tan extracts or spent chrome baths).

**Potentiometry:** Measures equilibrium cell potential ($E_{\text{cell}}$) at essentially **zero current** using a high-impedance voltmeter. The cell pairs a *reference electrode* of fixed, known potential—typically Saturated Calomel ($\text{SCE}$, $+0.241\text{ V}$ vs. SHE) or $\text{Ag/AgCl}$ ($+0.197\text{ V}$)—with an *indicator electrode* responsive to analyte activity (glass membrane for pH, $\text{Pt}$ wire for redox, $\text{Ag}$ wire for halides). At the equivalence point, $E_{\text{cell}}$ shifts sharply, locating the endpoint cleanly via the first-derivative peak ($\Delta E/\Delta V$) or second-derivative zero crossing ($\Delta^2 E/\Delta V^2$).

**Conductometry:** Measures bulk electrolytic conductance ($G = 1/R$, unit Siemens $\text{S}$) using an **alternating current (AC) Wheatstone bridge** ($1\text{–}3\text{ kHz}$) to prevent electrode polarization and electrolysis. Because conductance depends on *all* ions weighted by ionic mobility, replacing fast ions ($\text{H}^+$, $\lambda^0 = 349.8$; $\text{OH}^-$, $\lambda^0 = 198.0\text{ S cm}^2\text{ mol}^{-1}$) with slower ones ($\text{Na}^+, \text{Cl}^-$) yields sharp V-shaped intersections at the equivalence point.

```mermaid
flowchart LR
    T["Electroanalytical Titration"] --> P["Potentiometry (Zero Current)"]
    T --> C["Conductometry (AC Bridge)"]
    P --> P1["Ref + Indicator Electrode"]
    P1 --> P2["Sigmoid E vs V Curve"]
    C --> C1["Pt Blackened Cell (K_cell = l/A)"]
    C1 --> C2["Linear Piecewise G vs V Intersection"]
```

| Feature | Potentiometric Titration | Conductometric Titration |
| :--- | :--- | :--- |
| Measured quantity | Potential $E$ ($\text{mV}$) at $I \approx 0$ | Conductance $G$ ($\text{mS}$) via AC |
| Selectivity | Selective to one ion/redox couple | Non-selective (sum of all ions) |
| Curve shape | S-shaped (sigmoid) | Intersecting straight lines |
| Key tannery use | pH of lime/pickle liquors, redox chrome | Acid/base mixtures, weak acid in dark tan |
| Main interference | Liquid-junction potential, slow response | High background salt & temperature drift |

---

## 2. Standard Formulas & Governing Equations

- **Cell Potential & Nernst Equation (at $298\text{ K}$):**
  $$E_{\text{cell}} = E_{\text{ind}} - E_{\text{ref}} + E_j, \qquad E = E^0 - \frac{0.05916}{n}\log_{10} Q$$
- **Glass Electrode pH Response:**
  $$E_{\text{cell}} = K - 0.05916\,\text{pH}$$
- **Conductance, Specific Conductivity ($\kappa$), Cell Constant ($K_{\text{cell}}$):**
  $$G = \frac{1}{R}, \qquad \kappa = G \cdot K_{\text{cell}} = G\left(\frac{l}{A}\right), \qquad \Lambda_m = \frac{1000\,\kappa}{C}$$
  ($\kappa$ in $\text{S cm}^{-1}$, $C$ in $\text{mol L}^{-1}$, $\Lambda_m$ in $\text{S cm}^2\text{ mol}^{-1}$).
- **Kohlrausch's Law of Independent Ionic Migration:**
  $$\Lambda_m = \Lambda_m^0 - K\sqrt{C}, \qquad \Lambda_m^0 = \nu_+\lambda_+^0 + \nu_-\lambda_-^0$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Cell Constant and Molar Conductivity
A conductometric cell filled with $0.02\text{ M KCl}$ ($\kappa = 2.768 \times 10^{-3}\text{ S cm}^{-1}$) shows $R = 360\text{ }\Omega$. The same cell with $0.01\text{ M}$ organic acid shows $R = 1280\text{ }\Omega$. Find $K_{\text{cell}}$ and $\Lambda_m$ of the acid.

**Solution:**
$$K_{\text{cell}} = \kappa_{\text{KCl}} \cdot R_{\text{KCl}} = (2.768 \times 10^{-3})(360) = 0.9965\text{ cm}^{-1}$$
For the acid:
$$\kappa_{\text{acid}} = \frac{K_{\text{cell}}}{R_{\text{acid}}} = \frac{0.9965}{1280} = 7.785 \times 10^{-4}\text{ S cm}^{-1}$$
$$\Lambda_m = \frac{1000 \times 7.785 \times 10^{-4}}{0.01} = 77.85\text{ S cm}^2\text{ mol}^{-1}$$

### Worked Example 2 — First-Derivative Potentiometric Endpoint
Near equivalence in a $\text{HCl}$ vs. $\text{NaOH}$ titration, the pH meter records: $V = 24.80\text{ mL}$ ($\text{pH } 4.30$), $24.90\text{ mL}$ ($5.10$), $25.00\text{ mL}$ ($7.00$), $25.10\text{ mL}$ ($8.90$), $25.20\text{ mL}$ ($9.70$). Locate $V_{\text{eq}}$.

**Solution:** Computing $\Delta\text{pH}/\Delta V$ across adjacent intervals:
- $24.80\text{–}24.90$: $0.80 / 0.10 = 8.0\text{ mL}^{-1}$
- $24.90\text{–}25.00$: $1.90 / 0.10 = 19.0\text{ mL}^{-1}$ (max)
- $25.00\text{–}25.10$: $1.90 / 0.10 = 19.0\text{ mL}^{-1}$ (max)
- $25.10\text{–}25.20$: $0.80 / 0.10 = 8.0\text{ mL}^{-1}$
By symmetry of the maximum slope region, the equivalence point lies at **$V_{\text{eq}} = 25.00\text{ mL}$**.

### Practice Questions
1. Sketch and explain the conductometric titration curves for (a) strong acid vs. strong base, (b) weak acid ($\text{CH}_3\text{COOH}$) vs. strong base, and (c) mixture of $\text{HCl} + \text{CH}_3\text{COOH}$ vs. $\text{NaOH}$.
2. Why must a concentrated titrant ($10\times$–$20\times$ more concentrated than analyte) be used in conductometric titrations?
3. Derive the Nernst potential of a $\text{Fe}^{3+}/\text{Fe}^{2+}$ redox titration at half-equivalence and compare with $E^0$.
4. Explain the role of the internal buffer and KCl salt bridge in a combined glass–$\text{Ag/AgCl}$ pH electrode.

---

## 4. Quick Revision Summary

- **Temperature coefficient:** Electrolytic conductance rises $\sim 2\%\,^\circ\text{C}^{-1}$ as solvent viscosity falls—always thermostat cells.
- **Debye–Hückel–Onsager limit:** Strong electrolytes obey linearity of $\Lambda_m$ vs. $\sqrt{C}$; weak electrolytes curve steeply due to rapid dissociation upon dilution.
- **Exam pitfalls:**
  - Using DC instead of AC in conductometry (causes polarization error).
  - Forgetting the $1000$ factor in $\Lambda_m = 1000\kappa / C$ when $\kappa$ is in $\text{S cm}^{-1}$ and $C$ is in $\text{mol L}^{-1}$.
  - Neglecting the dilution correction $G_{\text{corr}} = G_{\text{obs}}(V_0 + V)/V_0$ when titrant volume is significant.

---

## 5. References & Further Reading

- [Chemistry LibreTexts — Potentiometric Methods & Conductometry](https://chem.libretexts.org)
- [NPTEL — Electroanalytical Techniques](https://nptel.ac.in)
- [BIS Standards — Methods of pH & Conductivity Measurement](https://www.bis.gov.in)
- [NDLI — Analytical Electrochemistry](https://ndl.iitkgp.ac.in)
