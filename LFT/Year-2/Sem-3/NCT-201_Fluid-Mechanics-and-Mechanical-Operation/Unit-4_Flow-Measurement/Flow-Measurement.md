# Flow Measurement in Open and Closed Channels

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NCT-201` — Fluid Mechanics and Mechanical Operation
> - **Unit:** Unit 4 — Flow Measurement
> - **Topic:** Venturi meter, orifice meter, Pitot tube, rotameter, notches and weirs, Manning's equation
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Accurate flow metering splits into **closed-conduit (pressure-driven) meters** and **open-channel (gravity-driven) structures**.

**Differential-Head Pipe Meters:** Both Venturi and orifice meters constrict flow area to accelerate the fluid and produce a measurable static pressure drop $\Delta P$. A *Venturi meter* features a smooth converging nozzle and gradual diffuser, recovering most pressure energy ($C_d \approx 0.96\text{--}0.99$, low permanent head loss, higher cost). An *orifice meter* inserts a sharp-edged concentric plate, forming a narrower *vena contracta* downstream with severe eddy dissipation ($C_d \approx 0.60\text{--}0.65$, compact and cheap, high permanent loss).

**Velocity & Variable-Area Meters:** A *Pitot-static tube* determines *local* velocity by comparing stagnation pressure (total head) with static pressure. A *rotameter* is a variable-area meter where a float rises inside a tapered vertical tube until upward drag and buoyancy balance downward weight; $\Delta P$ across the annulus stays nearly constant while flow area varies linearly with height.

**Open-Channel Flow:** Free-surface flow relies on bed slope rather than pipe pressure. *Weirs and notches* (rectangular, triangular V-notch, trapezoidal) create predictable head-discharge relations; V-notches excel at low flows because head changes remain large. Uniform open-channel velocity is modeled empirically via Manning's equation using roughness $n$ and hydraulic radius $R_h$.

```mermaid
flowchart LR
    A["Flow Measurement"] --> B["Closed Conduits"]
    A --> C["Open Channels"]
    B --> B1["Variable Head: Venturi & Orifice"]
    B --> B2["Point Velocity: Pitot-Static Tube"]
    B --> B3["Variable Area: Rotameter"]
    C --> C1["Notches & Weirs (Rectangular / V-Notch)"]
    C --> C2["Uniform Flow: Manning's Equation"]
```

| Closed-Conduit Meter | Measured Quantity | Typical $C_d$ | Permanent Head Loss | Key Advantage |
| :--- | :--- | :--- | :--- | :--- |
| Venturi meter | Bulk flow $Q$ | $0.96\text{--}0.99$ | Very low ($10\text{--}15\%$ of $\Delta h$) | High pressure recovery |
| Orifice meter | Bulk flow $Q$ | $0.60\text{--}0.65$ | High ($50\text{--}80\%$ of $\Delta h$) | Low cost, easy retrofit |
| Pitot-static tube | Point velocity $v$ | $0.98\text{--}1.00$ | Negligible | Profiles pipe cross-section |
| Rotameter | Bulk flow $Q$ | Depends on float | Moderate, nearly constant | Direct linear visual scale |

---

## 2. Standard Formulas & Governing Equations

- **Venturi / Orifice Discharge Equation ($\beta = D_2/D_1$, $A_2$ = throat/orifice area):**
  $$Q = \frac{C_d A_2}{\sqrt{1 - \beta^4}} \sqrt{2g \Delta h}, \qquad \Delta h = R_m\!\left(\frac{\rho_m}{\rho} - 1\right)$$
- **Pitot-Static Tube (local velocity):**
  $$v = C_p \sqrt{\frac{2(P_0 - P_s)}{\rho}} = C_p \sqrt{2g \Delta h}$$
- **Sharp-Crested Weirs / Notches ($H$ = head over crest):**
  - Rectangular weir (length $L$): $Q = \frac{2}{3} C_d L \sqrt{2g}\, H^{3/2}$
  - Triangular V-notch (angle $\theta$): $Q = \frac{8}{15} C_d \tan\!\left(\frac{\theta}{2}\right)\sqrt{2g}\, H^{5/2}$
- **Manning's Equation (SI units, $n$ in $\text{s/m}^{1/3}$):**
  $$V = \frac{1}{n} R_h^{2/3} S_0^{1/2}, \qquad Q = A V, \qquad R_h = \frac{A}{P_w}$$
- **Hydraulic Most Economical Rectangular Channel:** $b = 2y$, $R_h = y/2$.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Venturi Meter with Mercury Manometer
A horizontal Venturi meter ($D_1 = 0.20\text{ m}$, $D_2 = 0.10\text{ m}$, $C_d = 0.98$) measures water flow ($\rho = 1000\text{ kg/m}^3$). A differential mercury manometer ($\rho_m = 13{,}600\text{ kg/m}^3$) reads $R_m = 0.15\text{ m}$. Calculate the volumetric flow rate $Q$.

**Solution:** Differential head in meters of water:
$$\Delta h = 0.15 \times \left(\frac{13{,}600}{1000} - 1\right) = 0.15 \times 12.6 = 1.89\text{ m}$$
Area ratio and throat area:
$$\beta = \frac{0.10}{0.20} = 0.5 \implies \sqrt{1 - \beta^4} = \sqrt{1 - 0.0625} = 0.9682, \qquad A_2 = \frac{\pi(0.10)^2}{4} = 0.007854\text{ m}^2$$
$$Q = \frac{0.98 \times 0.007854}{0.9682}\sqrt{2 \times 9.81 \times 1.89} = 0.007949 \times 6.0895 = 0.0484\text{ m}^3\text{/s}$$

### Worked Example 2 — Uniform Flow via Manning's Equation
Water flows uniformly at depth $y = 1.2\text{ m}$ in a rectangular concrete channel ($n = 0.014$) of width $b = 3.0\text{ m}$ and bed slope $S_0 = 0.0009$. Determine mean velocity and discharge.

**Solution:**
$$A = b y = 3.0 \times 1.2 = 3.6\text{ m}^2, \qquad P_w = b + 2y = 3.0 + 2.4 = 5.4\text{ m}$$
$$R_h = \frac{3.6}{5.4} = 0.6667\text{ m} \implies R_h^{2/3} = 0.7631, \qquad S_0^{1/2} = 0.03$$
$$V = \frac{1}{0.014} \times 0.7631 \times 0.03 = 1.635\text{ m/s}, \qquad Q = 3.6 \times 1.635 = 5.89\text{ m}^3\text{/s}$$

### Practice Questions
1. Explain why a rotameter maintains a nearly constant pressure drop across its float across the entire measuring range, and derive the governing force balance on the float.
2. Water flows through an orifice meter ($D_1 = 150\text{ mm}$, $D_0 = 75\text{ mm}$, $C_d = 0.62$) showing a pressure drop of $28\text{ kPa}$. Compute $Q$ and compare the pressure recovery with a Venturi of equal throat.
3. A $90^\circ$ V-notch weir ($C_d = 0.60$) runs with head $H = 0.25\text{ m}$. Find the discharge in $\text{L/s}$.
4. Show that a rectangular open channel maximizes discharge for a fixed cross-sectional area when width $b = 2y$.

---

## 4. Quick Revision Summary

- **Rule of thumb on $\beta$:** Keep orifice ratio $0.25 \le \beta \le 0.75$ for reliable calibration; too high $\beta$ yields tiny $\Delta h$, while too low $\beta$ causes excessive permanent pressure loss.
- **Notch sensitivity:** V-notch ($Q \propto H^{5/2}$) is more accurate than rectangular ($Q \propto H^{3/2}$) at small discharges because percentage error in $H$ maps predictably across wide flow turndowns.
- **Exam pitfalls:**
  - Substituting the raw manometer reading $R_m$ into the Venturi equation instead of converting to head of the *flowing* fluid $\Delta h = R_m(\rho_m/\rho - 1)$.
  - Using the pipe diameter $D_1$ in place of the throat/orifice area $A_2$ inside the $C_d A_2/\sqrt{1-\beta^4}$ expression.
  - Using $1.486/n$ (US customary) instead of $1/n$ (SI units) in Manning's formula.
  - Assuming Pitot tube output directly equals average pipe velocity (it measures local centerline velocity; $v_{\text{avg}} \approx 0.8 v_{\max}$ in turbulent flow).

---

## 5. References & Further Reading

- [Engineering LibreTexts — Flow Measurement Devices](https://eng.libretexts.org)
- [MIT OpenCourseWare — Open-Channel Hydraulics](https://ocw.mit.edu)
- [NPTEL — Flow Measurement in Pipes and Channels](https://nptel.ac.in)
- [National Digital Library of India (NDLI) — Hydraulic Instrumentation](https://ndl.iitkgp.ac.in)
