# Ideal Reactors for Single Reactions

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NCT-309` — Chemical Reaction Engineering
> - **Unit:** Unit 3 — Ideal Reactors for Single Reactions
> - **Topic:** Batch, CSTR, PFR design equations, Levenspiel plots, reactors in series, recycle reactor
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Three idealized vessels anchor chemical reactor design. A **Batch** reactor charges once, mixes uniformly, and evolves over time. A **CSTR (MFR)** runs at steady state with *perfect backmixing*, so exit composition equals the uniform composition everywhere inside. A **PFR** treats fluid as discrete plugs moving without axial mixing; composition declines smoothly from inlet to outlet.

Graphically plotting $1/(-r_A)$ versus conversion $X_A$—a **Levenspiel plot**—reveals reactor volume immediately. Because $V/F_{A0}$ equals the **rectangle** $[X_A \times 1/(-r_{A,\text{out}})]$ for a CSTR and the **area under the curve** $\int_0^{X_A} dX_A/(-r_A)$ for a PFR, any positive-order reaction ($n > 0$, where $1/(-r_A)$ rises with $X_A$) always requires a **larger CSTR than PFR** for the same conversion.

Adding a **recycle loop** (recycle ratio $R = v_R / v_0$) around a PFR blends product back into the feed. As $R \to 0$ the unit behaves as a pure PFR; as $R \to \infty$ complete backmixing converts it into a CSTR—a useful compromise for autocatalytic reactions whose rate peaks at intermediate $X_A$.

```mermaid
flowchart LR
    A["Single Reaction Design"] --> B["Batch: t = N_A0 int dX/(-r_A V)"]
    A --> C["CSTR: V = F_A0 X_A / (-r_A,out)"]
    A --> D["PFR: V = F_A0 int dX/(-r_A)"]
    D --> E["Recycle Ratio R = v_R / v_0"]
    E -->|R = 0| D
    E -->|R -> inf| C
```

| Reactor Type | Mixing Pattern | Space Time $\tau = V/v_0$ ($\varepsilon_A = 0$) | Levenspiel Area ($V/F_{A0}$) | Best Suited For |
| :--- | :--- | :--- | :--- | :--- |
| **Batch** | Uniform in space, transient in time | $t = C_{A0}\int dX_A/(-r_A)$ | Area under curve (per charge) | Small-scale, pharmaceuticals |
| **CSTR (MFR)** | Complete backmixing | $C_{A0}X_A/(-r_{A,\text{out}})$ | Rectangle $X_A / (-r_{A,\text{out}})$ | $n < 0$, autocatalytic peak, cooling |
| **PFR** | Zero axial mixing, radial uniform | $C_{A0}\int_0^{X_A} dX_A/(-r_A)$ | Area under curve | Positive-order ($n > 0$) high $X_A$ |

---

## 2. Standard Formulas & Governing Equations

- **Design Equations (Constant Density, $\varepsilon_A = 0$):**
  $$V_{\text{CSTR}} = \frac{F_{A0}X_A}{-r_{A,\text{out}}}, \qquad V_{\text{PFR}} = F_{A0}\int_0^{X_A}\frac{dX_A}{-r_A}, \qquad \tau = \frac{V}{v_0} = \frac{C_{A0}V}{F_{A0}}$$
- **First-Order Steady-State Conversion ($-r_A = kC_A$):**
  - *Single CSTR:* $X_A = \dfrac{k\tau}{1 + k\tau}$
  - *$N$ Equal CSTRs in Series (each $\tau_i = \tau_{\text{total}}/N$):* $\dfrac{C_{AN}}{C_{A0}} = \dfrac{1}{(1 + k\tau_i)^N}$
  - *PFR:* $\dfrac{C_A}{C_{A0}} = e^{-k\tau}$
- **Recycle PFR Design Equation:**
  $$\frac{V}{F_{A0}} = (R + 1)\int_{\frac{R}{R+1}X_A}^{X_A}\frac{dX_A}{-r_A}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — CSTR vs. PFR Volume for First-Order Reaction
A liquid feed ($v_0 = 10\text{ L/min}$) undergoes first-order decomposition $A \to R$ with $k = 0.20\text{ min}^{-1}$. Compute the required reactor volume for $X_A = 0.90$ using (a) a single CSTR, and (b) a single PFR.

**Solution:**
- **(a) Single CSTR:**
  $$V_{\text{CSTR}} = \frac{v_0 X_A}{k(1 - X_A)} = \frac{10 \times 0.90}{0.20 \times (1 - 0.90)} = \frac{9.0}{0.020} = 450\text{ L}$$
- **(b) Single PFR:**
  $$V_{\text{PFR}} = \frac{v_0}{k}\ln\!\left(\frac{1}{1 - X_A}\right) = \frac{10}{0.20}\ln(10) = 50 \times 2.3026 = 115.1\text{ L}$$
*(At $90\%$ conversion, the CSTR requires $3.91\times$ the volume of the PFR because all fluid inside sits at the depleted exit concentration $0.10C_{A0}$.)*

### Worked Example 2 — Two Equal CSTRs in Series
Using the same liquid feed ($v_0 = 10\text{ L/min}$, $k = 0.20\text{ min}^{-1}$), evaluate the exit conversion achieved by two equal $50\text{ L}$ CSTRs connected in series, and compare with a single $100\text{ L}$ CSTR.

**Solution:**
- Space time per tank: $\tau_i = 50 / 10 = 5.0\text{ min}$.
- Concentration ratio across two equal tanks:
  $$\frac{C_{A2}}{C_{A0}} = \frac{1}{(1 + k\tau_i)^2} = \frac{1}{[1 + 0.20(5.0)]^2} = \frac{1}{4} = 0.25 \implies X_A = 75.0\%$$
- Single $100\text{ L}$ CSTR ($\tau = 10\text{ min}$):
  $$\frac{C_{A1}}{C_{A0}} = \frac{1}{1 + 0.20(10)} = \frac{1}{3} = 0.333 \implies X_A = 66.7\%$$
*(Staging reduces backmixing, lifting conversion from $66.7\%$ to $75.0\%$ at identical total volume.)*

### Practice Questions
1. On a Levenspiel plot for a second-order reaction, sketch the optimal sequence of a small CSTR and a large PFR—which vessel goes first, and why?
2. For an autocatalytic reaction where $1/(-r_A)$ displays a minimum at $X_A = 0.40$, explain why a CSTR up to $0.40$ followed by a PFR minimizes total volume.
3. Verify the limiting behavior of the recycle PFR equation as $R \to \infty$ using the Fundamental Theorem of Calculus (mean value over a shrinking interval).
4. Define **space velocity** ($SV = 1/\tau$) and state its physical meaning for a catalytic gas-phase reactor.

---

## 4. Quick Revision Summary

- **Ordering rule ($n > 0$):** For a given conversion, $V_{\text{PFR}} < V_{\text{CSTRs in series}} < V_{\text{single CSTR}}$.
- **Staging benefit:** As $N \to \infty$ equal CSTRs in series, performance converges monotonically to a PFR of equal total volume.
- **Exam pitfalls:**
  - Evaluating CSTR rate at *inlet* concentration $C_{A0}$ instead of *exit* concentration $C_A$.
  - Mixing up space time $\tau = V/v_0$ (always inlet conditions) with mean residence time $\bar{t}$ when $\varepsilon_A \neq 0$.
  - Putting the larger reactor first when ordering two unequal CSTRs for a reaction order $n > 1$ (smaller tank belongs first!).

---

## 5. References & Further Reading

- [MIT OpenCourseWare — Ideal Reactor Design](https://ocw.mit.edu)
- [Engineering LibreTexts — CSTR, PFR & Recycle Reactors](https://eng.libretexts.org)
- [NPTEL — Design for Single Reactions](https://nptel.ac.in)
- [National Digital Library of India (NDLI) — Levenspiel Plots & Reactors](https://ndl.iitkgp.ac.in)
