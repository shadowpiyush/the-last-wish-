> **Course Metadata**
> - **Program:** B.Tech — Chemical Engineering (`CHE`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NCH-301` — Computer Aided Equipment Design
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Pressure Vessel Sizing, CapEx/OpEx, Lang Factor, Six-Tenths Rule, NPV/DCFRR & Optimization
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Process Overview

Process design converts a flowsheet into safe, code-compliant mechanical equipment (`NCH 301` — ASME Section VIII, TEMA exchangers, tray columns) and evaluates commercial viability (`NCH 304`) using time-value-of-money metrics. Exams combine quick sizing calculations with capital scaling and discounted profitability comparisons.

```mermaid
flowchart LR
    A["Process Flowsheet (P, T, Flow)"] --> B["Equipment Sizing (ASME / TEMA / CAD)"]
    B --> C["Purchased Equipment Cost (C_E)"]
    C --> D["Fixed Capital Investment (Lang / Module)"]
    D --> E["OpEx, Revenue & Depreciation"]
    E --> F["Profitability (NPV, DCFRR, Payback)"]
```

| Metric / Component | Definition / Purpose | Decision Rule / Typical Value |
| --- | --- | --- |
| **CapEx (TCI = FCI + WC)** | Fixed capital (equipment, piping, civil) + working capital | Working capital $\approx 15$–$20\%$ of FCI |
| **OpEx (TPC)** | Raw materials, utilities, labor, maintenance, overhead | Often $60$–$80\%$ variable in bulk chemicals |
| **Lang Factor ($F_L$)** | Multiplier converting equipment cost to FCI | Solid: $3.10$, Solid-fluid: $3.63$, Fluid: $4.74$ |
| **Depreciation (SL / MACRS)** | Non-cash tax shield allocating FCI over useful life | Reduces taxable income; added back to cash flow |
| **NPV** | Sum of discounted annual cash flows minus initial outlay | Accept if $\text{NPV} > 0$ at MARR |
| **DCFRR / IRR** | Discount rate yielding $\text{NPV} = 0$ | Accept if $\text{DCFRR} > \text{MARR}$ |

---

## 2. Key Equations & Theoretical Foundations

For a **thin-walled cylindrical pressure vessel** under internal gauge pressure $P$ (inside radius $R_i$, allowable stress $S$, weld joint efficiency $E$, corrosion allowance $c$), ASME circumferential stress sizing gives:

$$t_{\text{shell}} = \frac{P R_i}{S E - 0.6 P} + c$$

(Add $10\%$ margin or select the next standard commercial plate thickness above $t_{\text{shell}}$.)

**Capacity-cost scaling (Six-Tenths Rule)** and **Lang Factor estimation** quickly yield order-of-magnitude Fixed Capital Investment (FCI):

$$C_2 = C_1 \left(\frac{Q_2}{Q_1}\right)^n \quad (n \approx 0.6), \qquad \text{FCI} = F_L \sum C_{E,i}$$

For **cost-index escalation** across years, $C_{\text{new}} = C_{\text{old}} \frac{\text{CEPCI}_{\text{new}}}{\text{CEPCI}_{\text{old}}}$.

**Net Present Value (NPV)** over project life $N$ at discount rate $i$ with annual after-tax cash flows $CF_k$ and initial outlay $CF_0$ is:

$$\text{NPV} = \sum_{k=1}^{N} \frac{CF_k}{(1 + i)^k} - CF_0$$

Where **annual cash flow** uses straight-line depreciation $D = (\text{FCI} - V_s)/N$ and tax rate $T$:

$$CF_k = (R_k - \text{OpEx}_k - D)(1 - T) + D$$

In **process optimization**, economic trade-offs (e.g., optimal pipe diameter or insulation thickness) set $\frac{d(\text{Total Annualized Cost})}{dx} = 0$, balancing declining OpEx against rising annualized CapEx.

---

## 3. Original Worked Examples & Practice Numericals

### Example 1: Thin-Walled Cylindrical Vessel Thickness
**Problem:** A carbon-steel separator ($R_i = 0.80\text{ m} = 800\text{ mm}$) operates at design pressure $P = 1.5\text{ MPa}$. Given allowable stress $S = 120\text{ MPa}$, double-welded butt-joint efficiency $E = 0.85$, and corrosion allowance $c = 3.0\text{ mm}$, compute minimum plate thickness and specify a standard plate.

**Solution:**
$$t = \frac{1.5 \times 800}{(120 \times 0.85) - (0.6 \times 1.5)} + 3.0 = \frac{1200}{102.0 - 0.9} + 3.0 = \frac{1200}{101.1} + 3.0 = 11.87 + 3.0 = 14.87\text{ mm}$$
Round up to the next standard commercial plate: **$16\text{ mm}$** (also check $t/R_i = 16/800 = 0.02 < 0.1$, confirming thin-wall assumption).

### Example 2: Six-Tenths Scaling, Lang Factor & Payback
**Problem:** Purchased equipment for a $10\text{ kt/yr}$ fluid-processing unit costs $\$2.0\text{ M}$. Estimate the FCI for a $30\text{ kt/yr}$ plant ($n = 0.6$, $F_L = 4.74$) and calculate simple payback if annual after-tax cash flow is $\$4.58\text{ M/yr}$.

**Solution:**
1. Scaled equipment cost:
   $$C_2 = 2.0 \times \left(\frac{30}{10}\right)^{0.6} = 2.0 \times 1.933 = \$3.87\text{ M}$$
2. Fixed Capital Investment:
   $$\text{FCI} = 4.74 \times 3.866 = \$18.33\text{ M}$$
3. Simple payback period:
   $$t_{\text{PB}} = \frac{\text{FCI}}{CF_{\text{annual}}} = \frac{18.33}{4.58} = 4.00\text{ yr}$$

---

## 4. Quick Revision Summary — Exam Pitfalls & Practice Problems

**Common Exam Pitfalls:**
- **Forgetting to add back depreciation:** Depreciation lowers *taxes*, not cash leaving the bank—always add $+D$ after applying $(1-T)$.
- **Design vs. operating pressure:** Always size vessels at *design* pressure (typically $10\%$ or $1.7\text{ bar}$ above max operating pressure) plus hydrostatic head, never normal operating pressure.
- **Working capital in NPV:** Working capital is invested at $t = 0$ and *recovered* at the end of project life $t = N$.

**Practice Problems:**
1. A plant has FCI $= \$10\text{ M}$, salvage value $V_s = \$1\text{ M}$, life $N = 9\text{ yr}$, annual revenue $\$6\text{ M}$, cash OpEx $\$2\text{ M}$, and tax rate $30\%$. Compute annual after-tax cash flow using straight-line depreciation.
2. Explain why **DCFRR** can mis-rank mutually exclusive projects of very different scales compared to **NPV**.
3. Define **minimum approach temperature ($\Delta T_{\min}$)** in heat-exchanger networks and explain its CapEx vs. OpEx trade-off.
4. Contrast **torispherical**, **ellipsoidal ($2:1$)**, and **hemispherical** heads for pressure vessels in terms of wall thickness and fabrication cost.

---

## 5. References & Further Reading
- [Engineering LibreTexts — Process Design, Equipment Sizing & Economics](https://eng.libretexts.org)
- [MIT OpenCourseWare — Chemical Plant Design & Economics](https://ocw.mit.edu)
- [NPTEL — Plant Design, Economics & Equipment Design](https://nptel.ac.in)
- [OpenStax — Principles of Engineering Economics Concepts](https://openstax.org)
