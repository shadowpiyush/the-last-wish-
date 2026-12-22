# Chemical Kinetics and Reaction Rates

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NCY-102` — Engineering Chemistry
> - **Unit:** Unit 2 — Chemical Kinetics and Surface Chemistry
> - **Topic:** Chemical Kinetics (Second-Order Reactions, Determination of Order, Fast/Slow Reactions, Steady-State Approximation, Arrhenius Equation, Transition State Theory & Enzyme Catalysis)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Thermodynamics tells you *whether* a reaction is spontaneous ($\Delta G < 0$); **chemical kinetics** tells you *how fast* it happens and *along what molecular pathway*. Even diamond converting to graphite is thermodynamically favored—only kinetics keeps diamonds forever!

```mermaid
flowchart LR
    R["Reactants"] -- "Collision / Activation<br/>Energy E_a" --> TS["Transition State /<br/>Activated Complex (‡)"]
    TS --> P["Products"]
    E["Enzyme Catalyst (E)"] -. "Lowers E_a via<br/>ES Complex" .-> TS
```

- **Second-Order Reactions:** Rate scales as $[A]^2$ (identical reactants) or $[A][B]$ (distinct reactants). Unlike first-order half-lives (constant!), a second-order half-life **doubles** every time concentration halves ($t_{1/2} \propto 1/[A]_0$).
- **Steady-State Approximation (SSA):** Highly reactive short-lived intermediates ($I$) stay at tiny, nearly constant concentrations, so setting $d[I]/dt \approx 0$ turns messy coupled ODEs into clean algebraic rate laws.
- **Collision Theory vs Transition State Theory (TST):**
  - *Collision Theory:* $k = P Z e^{-E_a/RT}$ (requires sufficient energy *and* proper orientation $P$).
  - *TST (Eyring):* Models an equilibrium between reactants and the activated complex ($\ddagger$), linking rate constant directly to enthalpy ($\Delta H^\ddagger$) and entropy ($\Delta S^\ddagger$) of activation.
- **Enzyme Catalysis (Michaelis–Menten):** Enzymes bind substrate into an $ES$ complex, achieving dramatic rate accelerations with sharp substrate saturation ($V_{\max}$).

---

## 2. Standard Formulas, Derivations & Theorems

- **Integrated Second-Order Rate Laws:**
  - Single species ($2A \to \text{products}$, rate $= k[A]^2$):
    $$\frac{1}{[A]} - \frac{1}{[A]_0} = kt, \qquad t_{1/2} = \frac{1}{k[A]_0}$$
  - Unequal species ($A + B \to \text{products}$, $a = [A]_0 \neq b = [B]_0$):
    $$k = \frac{2.303}{t(a - b)}\log_{10}\!\left[\frac{b(a - x)}{a(b - x)}\right]$$
- **Arrhenius Equation & Two-Temperature Form:**
  $$k = A\,e^{-E_a/(RT)}, \qquad \ln\!\left(\frac{k_2}{k_1}\right) = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$$
- **Eyring Equation (Transition State Theory):**
  $$k = \frac{k_B T}{h} e^{-\Delta G^\ddagger / (RT)} = \frac{k_B T}{h} e^{\Delta S^\ddagger / R}\,e^{-\Delta H^\ddagger / (RT)}$$
- **Michaelis–Menten Enzyme Kinetics (derived via SSA on $[ES]$):**
  $$v = \frac{V_{\max}[S]}{K_M + [S]}, \qquad \text{Lineweaver–Burk: } \frac{1}{v} = \frac{K_M}{V_{\max}}\frac{1}{[S]} + \frac{1}{V_{\max}}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Second-Order Concentration & Half-Life
**Problem:** A dimerization $2A \to A_2$ follows second-order kinetics with $k = 0.040\,\text{L·mol}^{-1}\text{·s}^{-1}$ and initial concentration $[A]_0 = 0.50\,\text{mol/L}$. Find the first half-life and the concentration after $100\,\text{s}$.

**Solution:**
1. First half-life: $t_{1/2} = \frac{1}{k[A]_0} = \frac{1}{(0.040)(0.50)} = \mathbf{50\,\text{s}}$.
2. Concentration at $t = 100\,\text{s}$:
   $$\frac{1}{[A]} = \frac{1}{0.50} + (0.040)(100) = 2 + 4 = 6\,\text{L/mol} \implies [A] = \mathbf{0.167\,\text{mol/L}}$$

### Worked Example 2 — Activation Energy from Two Temperatures
**Problem:** A reaction rate constant triples when temperature rises from $300\,\text{K}$ to $315\,\text{K}$. Find $E_a$ ($R = 8.314\,\text{J·mol}^{-1}\text{·K}^{-1}$).

**Solution:**
$$\ln(3) = \frac{E_a}{8.314}\left(\frac{1}{300} - \frac{1}{315}\right) = \frac{E_a}{8.314}\cdot\frac{15}{94500}$$
$$E_a = \frac{1.0986 \times 8.314 \times 94500}{15} \approx \mathbf{57{,}545\,\text{J/mol} \approx 57.5\,\text{kJ/mol}}$$

### Practice Questions (Exam-Style)
1. Using the steady-state approximation, derive the rate law for $2\text{N}_2\text{O}_5 \to 4\text{NO}_2 + \text{O}_2$ or the Lindemann unimolecular mechanism $A + A \rightleftharpoons A^* + A,\ A^* \to P$.
2. Outline four experimental methods to determine reaction order (integrated plot, half-life, differential van 't Hoff, isolation method).
3. Show that when $[S] = K_M$, the enzyme velocity equals exactly $\frac{1}{2}V_{\max}$.

---

## 4. Quick Revision Summary

- **Plot Linearity Test:** $0^{\text{th}}$ order: $[A]$ vs $t$; $1^{\text{st}}$ order: $\ln[A]$ vs $t$; $2^{\text{nd}}$ order: $1/[A]$ vs $t$.
- **Unit of $k$:** Always $(\text{mol/L})^{1 - n}\,\text{s}^{-1}$ for overall order $n$.
- **Common Exam Pitfalls:**
  - Plugging Celsius temperatures instead of Kelvin into Arrhenius/Eyring equations.
  - Confusing $E_a$ units (`J/mol` vs `kJ/mol`) when dividing by $R = 8.314\,\text{J·mol}^{-1}\text{·K}^{-1}$.

---

## 5. References & Further Reading

1. **OpenStax (Rice University)** — *Chemistry 2e* (Ch. 12: Kinetics). Official URL: https://openstax.org/details/books/chemistry-2e
2. **Chemistry LibreTexts** — *Chemical Kinetics & Enzyme Catalysis*. Official URL: https://chem.libretexts.org/
3. **NPTEL / SWAYAM** — *Chemical Kinetics and Reaction Dynamics*. Official URL: https://nptel.ac.in/
