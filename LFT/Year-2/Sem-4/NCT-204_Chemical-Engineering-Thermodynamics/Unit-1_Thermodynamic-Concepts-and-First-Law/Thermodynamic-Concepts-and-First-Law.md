# Thermodynamic Concepts and First Law

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `NCT-204` — Chemical Engineering Thermodynamics
> - **Unit:** Unit 1 — Thermodynamic Concepts and First Law
> - **Topic:** Systems & state functions, zeroth law, closed-system first law, reversible processes, enthalpy, steady-flow energy equation
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Thermodynamics tracks energy conversions across macroscopic boundaries without modeling individual molecules. Properties divide into **intensive** (independent of system size: $T, P, \rho$, molar volume $V$) and **extensive** (scale with mass: $U, H, V_{\text{total}}$). **State functions** depend only on end states ($U, H, T, P$), whereas **path functions**—heat ($Q$) and work ($W$)—depend on the exact route taken between states.

The **First Law** expresses energy conservation. In a closed (non-flow) system, internal energy ($U$) shifts only through heat and boundary/shaft work. In an open (steady-flow) process unit—such as a pump, compressor, turbine, or throttle—fluid crosses the boundary carrying **flow work** ($PV$), so $U$ combines cleanly with $PV$ to form **enthalpy** ($H = U + PV$).

```mermaid
flowchart TD
    A["First Law Analysis"] --> B["Closed System (Batch)"]
    A --> C["Open Steady-Flow System"]
    B --> B1["Delta U = Q - W (or Q + W)"]
    C --> C1["Nozzle/Diffuser: H + v^2/2 = const"]
    C --> C2["Throttle: H_1 = H_2 (isenthalpic)"]
    C --> C3["Turbine/Compressor: W_s = -Delta H"]
    C --> C4["Heat Exchanger: Q = Delta H"]
```

| Ideal-Gas Reversible Process | Path Constraint | Boundary Work ($W = \int P\,dV$) | First Law Result |
| :--- | :--- | :--- | :--- |
| **Isochoric** | $V = \text{const}$ | $0$ | $Q = \Delta U = nC_v\Delta T$ |
| **Isobaric** | $P = \text{const}$ | $P(V_2 - V_1)$ | $Q = \Delta H = nC_p\Delta T$ |
| **Isothermal** | $T = \text{const}$ | $nRT\ln(V_2/V_1)$ | $Q = W,\ \Delta U = \Delta H = 0$ |
| **Adiabatic** | $PV^\gamma = \text{const}$ | $(P_1V_1 - P_2V_2)/(\gamma - 1)$ | $W = -\Delta U$ |

---

## 2. Standard Formulas & Governing Equations

- **Closed-System First Law (engineering convention: $Q$ in, $W$ out positive):**
  $$\Delta U = Q - W, \qquad dU = \delta Q - \delta W, \qquad H \equiv U + PV$$
- **Ideal Gas Heat Capacities:**
  $$C_p - C_v = R, \qquad \gamma = \frac{C_p}{C_v}, \qquad dU = C_v\,dT, \qquad dH = C_p\,dT$$
- **Steady-Flow Energy Equation (SFEE, unit mass basis):**
  $$\Delta H + \frac{\Delta v^2}{2} + g\Delta z = q - w_s$$
- **Throttling (Joule-Thomson Expansion):**
  $$q = w_s = 0,\ \Delta v \approx 0,\ \Delta z = 0 \implies H_1 = H_2$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Isothermal vs. Isobaric Expansion of an Ideal Gas
Two moles of an ideal gas at $300\text{ K}$ expand from $V_1 = 5\text{ L}$ to $V_2 = 20\text{ L}$. Find the work done and heat transferred for (a) a reversible isothermal expansion, and (b) a reversible constant-pressure expansion held at the final pressure $P_2$.

**Solution:**
- **(a) Isothermal:** Since $\Delta U = 0$:
  $$W = Q = nRT\ln\!\left(\frac{V_2}{V_1}\right) = 2(8.314)(300)\ln(4) = 4988.4 \times 1.3863 = 6.92\text{ kJ}$$
- **(b) Constant-pressure at $P_2 = nRT/V_2$:**
  $$W = P_2(V_2 - V_1) = nRT\left(1 - \frac{V_1}{V_2}\right) = 4988.4(1 - 0.25) = 3.74\text{ kJ}$$
*(Notice the reversible isothermal path extracts more work because pressure drops gradually rather than sitting at $P_2$ throughout.)*

### Worked Example 2 — Steady-Flow Steam Turbine Output
Steam enters an adiabatic-jacketed turbine at $\dot{m} = 2.0\text{ kg/s}$ with $H_1 = 3200\text{ kJ/kg}$ and $v_1 = 50\text{ m/s}$, exiting at $H_2 = 2600\text{ kJ/kg}$ and $v_2 = 150\text{ m/s}$. Heat loss to surroundings is $40\text{ kW}$ ($\dot{Q} = -40\text{ kW}$). Neglecting elevation changes, find the shaft power output $\dot{W}_s$.

**Solution:**
- Enthalpy change: $\Delta H = 2600 - 3200 = -600\text{ kJ/kg}$.
- Kinetic energy change (divide $\text{m}^2/\text{s}^2$ by $1000$ to get $\text{kJ/kg}$):
  $$\frac{v_2^2 - v_1^2}{2000} = \frac{150^2 - 50^2}{2000} = \frac{20{,}000}{2000} = +10\text{ kJ/kg}$$
- Apply SFEE:
  $$\dot{W}_s = \dot{Q} - \dot{m}\left(\Delta H + \frac{\Delta v^2}{2000}\right) = -40 - 2.0(-600 + 10) = -40 + 1180 = 1140\text{ kW}$$

### Practice Questions
1. Explain clearly why $\Delta U = Q - W$ in Smith–Van Ness sign convention often appears as $\Delta U = Q + W$ in chemistry textbooks, and state how to avoid sign errors.
2. Calculate the exit velocity of steam accelerated from $20\text{ m/s}$ through a well-insulated nozzle when its enthalpy falls by $180\text{ kJ/kg}$.
3. Show that for a reversible adiabatic expansion of an ideal gas, $TV^{\gamma - 1} = \text{constant}$ and $TP^{(1-\gamma)/\gamma} = \text{constant}$.
4. Does an ideal gas change temperature during an isenthalpic throttling expansion? Justify using the Joule-Thomson coefficient $\mu_{\text{JT}} = (\partial T/\partial P)_H$.

---

## 4. Quick Revision Summary

- **Sign discipline:** Always declare whether $W$ means work done *by* the system ($\Delta U = Q - W$) or *on* the system ($\Delta U = Q + W$) before writing a single equation.
- **Kinetic-energy unit factor:** In SFEE, $1\text{ kJ/kg} = 1000\text{ m}^2/\text{s}^2$—forgetting the factor of $1000$ inflates KE by three orders of magnitude.
- **Exam pitfalls:**
  - Using $P_1V_1$ formula for *irreversible* expansion against constant external pressure $P_{\text{ext}}$ (where $W = P_{\text{ext}}\Delta V$).
  - Applying $C_p - C_v = R$ to liquids or dense real gases.
  - Using $U$ instead of $H$ in steady-flow open-system turbine/compressor balances.

---

## 5. References & Further Reading

- [MIT OpenCourseWare — Chemical Engineering Thermodynamics](https://ocw.mit.edu)
- [Engineering LibreTexts — First Law & Open Systems](https://eng.libretexts.org)
- [NPTEL — First Law of Thermodynamics](https://nptel.ac.in)
- [National Digital Library of India (NDLI) — Engineering Thermodynamics](https://ndl.iitkgp.ac.in)
