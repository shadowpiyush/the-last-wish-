# Physical Chemistry I–III

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Chemistry (`CHY`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NCY-205` — Physical Chemistry-I (Thermodynamics & Phase Equilibria)
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Physical Chemistry I–III (thermo, equilibria, electrochemistry, kinetics, surface/catalysis, colloids)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Conceptual Map

Physical Chemistry I–III translates microscopic molecular behavior into macroscopic observables: energy, spontaneity, phase stability, electrode potentials, reaction rates, and interfacial phenomena. Exam mastery rests on tracking exact state-function conditions (constant $T,V$ vs $T,P$), sign conventions for work and heat, and rate-law approximations (steady-state vs pre-equilibrium).

```mermaid
flowchart TD
    A["Laws of Thermodynamics & Maxwell Relations"] --> B["Chemical Potential & Phase Equilibria"]
    B --> C["Electrochemistry: Nernst & Debye-Huckel"]
    A --> D["Chemical Kinetics & Transition State Theory"]
    D --> E["Heterogeneous Catalysis: Langmuir & BET"]
    E --> F["Surface Chemistry, Colloids & Micellization"]
```

| Area | Primary State Function / Law | Core Exam Application |
|---|---|---|
| **Thermodynamics** | $U, H, A, G$ + Maxwell relations | Entropy of mixing, Joule–Thomson inversion, spontaneity |
| **Phase Equilibria** | Gibbs phase rule & Clapeyron equation | Eutectic/peritectic diagrams, azeotropes, colligative shifts |
| **Electrochemistry** | Nernst, Kohlrausch, Debye–Hückel limiting law | Activity coefficients, $E^\circ$ to $\Delta G^\circ$/$K$, potentiometry |
| **Kinetics** | Arrhenius, Eyring TST, Lindemann–Hinshelwood | Unimolecular pressure falloff, enzyme Michaelis–Menten |
| **Surfaces & Colloids** | Gibbs adsorption, Langmuir/BET, DLVO | Surface area extraction, CMC, zeta potential & coagulation |

## 2. Key Theorems, Governing Equations & Reference Tables

### Fundamental Thermodynamic Differentials & Gibbs–Helmholtz
For a closed system with $PV$-work only:

$$dG = -S\,dT + V\,dP + \sum_i \mu_i\,dn_i, \qquad \left(\frac{\partial (G/T)}{\partial T}\right)_P = -\frac{H}{T^2}$$

Phase equilibrium along a coexistence curve obeys the Clausius–Clapeyron relation (for ideal vapor, $\Delta V \approx RT/P$):

$$\ln\frac{P_2}{P_1} = -\frac{\Delta H_{\text{vap}}}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right)$$

### Electrochemistry & Non-Ideal Solutions
Cell potential and ionic strength ($I = \frac{1}{2}\sum_i c_i z_i^2$):

$$E = E^\circ - \frac{RT}{nF}\ln Q, \qquad \log_{10}\gamma_\pm = -A|z_+ z_-|\sqrt{I}$$

### Kinetics & Surface Adsorption Summary

| Model | Governing Equation | Diagnostic Linear Plot |
|---|---|---|
| **Eyring TST** | $k = \dfrac{k_B T}{h}\exp\!\left(\dfrac{\Delta S^\ddagger}{R} - \dfrac{\Delta H^\ddagger}{RT}\right)$ | $\ln(k/T)$ vs $1/T$ |
| **Michaelis–Menten** | $v = \dfrac{V_{\max}[S]}{K_M + [S]}$ | $1/v$ vs $1/[S]$ (Lineweaver–Burk) |
| **Langmuir Isotherm** | $\theta = \dfrac{KP}{1+KP}$ | $P/V$ vs $P$ (monolayer) |
| **BET Isotherm** | $\dfrac{P}{V(P_0-P)} = \dfrac{1}{V_m c} + \dfrac{c-1}{V_m c}\dfrac{P}{P_0}$ | $\dfrac{P}{V(P_0-P)}$ vs $P/P_0$ |

## 3. Original Worked Examples

### Example 1: Steady-State Approximation on Lindemann–Hinshelwood Mechanism
**Problem:** Derive the rate law for unimolecular isomerization $A \to P$ via activation ($k_1$), deactivation ($k_{-1}$), and product formation ($k_2$), and determine the high- and low-pressure limits.

**Solution:**
1. Steps: $A + A \xrightarrow{k_1} A^* + A$; $A^* + A \xrightarrow{k_{-1}} A + A$; $A^* \xrightarrow{k_2} P$.
2. Apply steady-state approximation to $A^*$:
   $$\frac{d[A^*]}{dt} = k_1[A]^2 - k_{-1}[A^*][A] - k_2[A^*] = 0 \implies [A^*] = \frac{k_1[A]^2}{k_{-1}[A] + k_2}$$
3. Rate of product formation:
   $$r = k_2[A^*] = \frac{k_1 k_2 [A]^2}{k_{-1}[A] + k_2}$$
4. **High pressure** ($k_{-1}[A] \gg k_2$): $r \approx \frac{k_1 k_2}{k_{-1}}[A]$ (first order).
   **Low pressure** ($k_2 \gg k_{-1}[A]$): $r \approx k_1[A]^2$ (second order, collisional activation is rate-determining).

### Example 2: Thermodynamic Parameters from a Galvanic Cell
**Problem:** A cell with $n=2$ has $E^\circ = 1.10\;\text{V}$ at $298\;\text{K}$ and temperature coefficient $(\partial E^\circ/\partial T)_P = -4.0 \times 10^{-4}\;\text{V K}^{-1}$. Compute $\Delta G^\circ$, $\Delta S^\circ$, and $\Delta H^\circ$ ($F = 96485\;\text{C mol}^{-1}$).

**Solution:**
1. $\Delta G^\circ = -nFE^\circ = -2(96485)(1.10) = -212.3\;\text{kJ mol}^{-1}$.
2. $\Delta S^\circ = nF\left(\frac{\partial E^\circ}{\partial T}\right)_P = 2(96485)(-4.0\times 10^{-4}) = -77.2\;\text{J mol}^{-1}\text{K}^{-1}$.
3. $\Delta H^\circ = \Delta G^\circ + T\Delta S^\circ = -212.3 + 298(-0.0772) = -235.3\;\text{kJ mol}^{-1}$.

## 4. Quick Revision Summary & Practice Questions

1. Starting from $dA = -S\,dT - P\,dV$, derive the Maxwell relation $(\partial S/\partial V)_T = (\partial P/\partial T)_V$ and evaluate it for a van der Waals gas.
2. Sketch a binary liquid–vapor phase diagram exhibiting a minimum-boiling azeotrope and explain why fractional distillation cannot yield both pure components.
3. For a reversible consecutive reaction $A \xrightarrow{k_1} B \xrightarrow{k_2} C$, find $t_{\max}$ at which $[B]$ peaks.
4. Explain the Hardy–Schulze rule and DLVO potential curve (van der Waals attraction vs electrical double-layer repulsion) for lyophobic colloids.

## 5. References & Further Reading — Common Pitfalls & Open References

- **Mixing units in $R$ and $T$:** Always use $R = 8.314\;\text{J mol}^{-1}\text{K}^{-1}$ with $\Delta H$ in joules (not kJ) inside Clausius–Clapeyron and Arrhenius equations.
- **Forgetting $2.303$:** Converting $\ln$ to $\log_{10}$ in Nernst yields $0.05916/n\;\text{V}$ at $298\;\text{K}$, whereas Debye–Hückel is already written in $\log_{10}$.
- **Misapplying pre-equilibrium:** Pre-equilibrium holds only when $k_{-1} \gg k_2$; when $k_2$ is comparable to $k_{-1}$, steady-state must be used.
- **Langmuir assumptions violated:** Chemisorption with variable $\Delta H_{\text{ads}}$ fits Freundlich/Temkin isotherms better than Langmuir's uniform-surface model.

**Open References:**
- [Chemistry LibreTexts — Physical Chemistry](https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps)
- [MIT OpenCourseWare — Thermodynamics & Kinetics](https://ocw.mit.edu/courses/5-60-thermodynamics-kinetics-spring-2008/)
- [NPTEL — Physical Chemistry & Electrochemistry](https://nptel.ac.in/)
