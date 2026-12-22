# Chemical Reaction Engineering and Process Control Basics

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NCT-102` — Introduction to Chemical Engineering & Chemical Technology
> - **Unit:** Unit 4 — Chemical Reaction Engineering and Process Control Basics
> - **Topic:** Reaction rate, batch vs. CSTR vs. PFR, catalysis, open-loop vs. closed-loop feedback control, instrumentation
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

The chemical reactor sits at the heart of a process plant because it creates the value-adding molecular transformation. **Chemical reaction engineering (CRE)** combines reaction kinetics with mass/heat balances to pick the best reactor type and size, while **process control** keeps variables like temperature, pressure, level, and composition safely near their target setpoints despite disturbances.

### Ideal Reactor Comparison (Qualitative)

| Feature | Batch Reactor | CSTR (Continuous Stirred-Tank) | PFR (Plug Flow Reactor) |
| --- | --- | --- | --- |
| **Mode** | Unsteady-state, closed during run | Steady-state, continuous | Steady-state, continuous |
| **Mixing** | Spatially uniform; changes with time | Perfectly mixed; outlet = tank state | No axial mixing; varies along length |
| **Best Use Case** | Small volumes, pharma, specialty dyes | Liquid phase, easy heat control, slow reactions | Large throughput, gas phase, high conversion |
| **Volume Efficiency** (positive order) | High (per batch time) | Larger volume required | Smaller volume than CSTR for same $X_A$ |

**Catalysts** accelerate desired reactions by providing an alternative pathway with lower activation energy ($E_a$) without being consumed thermodynamically. In **homogeneous catalysis**, catalyst and reactants share one phase (e.g., acid-catalyzed esterification); in **heterogeneous catalysis**, solid catalysts promote fluid-phase reactions via adsorption, surface reaction, and desorption (e.g., iron catalyst in Haber-Bosch).

### Open-Loop vs. Closed-Loop Control

In an **open-loop** system (e.g., a fixed-timer heater), the controller sends a command without checking the actual outcome, so disturbances degrade performance. A **closed-loop feedback** system continuously measures the controlled variable, compares it with a setpoint, and adjusts a final control element:

```mermaid
flowchart LR
    SP["Setpoint (SP)"] --> SUM(("Error<br/>e = SP - PV"))
    SUM --> CTRL["Controller<br/>(P / PI / PID)"]
    CTRL --> ACT["Final Control Element<br/>(Control Valve)"]
    ACT --> PROC["Process / Reactor"]
    PROC --> PV["Controlled Variable (PV)"]
    PV --> SENS["Sensor / Transmitter"]
    SENS --> SUM
```

- **Sensor/Transmitter:** Thermocouples, RTDs, orifice plates, pH probes converting physical signals to 4–20 mA or digital readings.
- **Controller:** Computes corrective action (Proportional, Integral, Derivative).
- **Final Control Element:** Typically a pneumatic or electric control valve (or variable-frequency drive).

---

## 2. Standard Formulas, Balances & Frameworks

**Reaction Rate Law (Power-Law Form, reactant $A$):**
$$-r_A = k(T)\, C_A^n, \qquad k(T) = k_0 \exp\!\left(-\frac{E_a}{RT}\right)$$

**Isothermal First-Order Design Equations ($-r_A = k C_A$, constant density):**
$$\text{Batch time: } t = -\frac{1}{k}\ln(1 - X_A)$$
$$\text{PFR space time: } \tau_{\text{PFR}} = -\frac{1}{k}\ln(1 - X_A)$$
$$\text{CSTR space time: } \tau_{\text{CSTR}} = \frac{V}{v_0} = \frac{X_A}{k(1 - X_A)}$$

**Proportional (P-Only) Controller Equation:**
$$p(t) = p_0 + K_c\, e(t), \qquad e(t) = y_{\text{sp}}(t) - y_m(t)$$
where $p_0$ is bias output, $K_c$ is proportional gain, and $e$ is error between setpoint and measurement.

---

## 3. Original Worked Examples & Practice Questions

### Solved Example 1: Batch vs. CSTR Time for 80% Conversion
A liquid-phase reaction $A \to B$ follows first-order kinetics with $k = 0.05\text{ min}^{-1}$ at $60^\circ\text{C}$. Calculate (a) the batch reaction time needed to reach $80\%$ conversion ($X_A = 0.80$), and (b) the space time $\tau$ required in a single CSTR for the same conversion.

**Solution:**
(a) Batch (same formula as PFR for constant-density first-order):
$$t = -\frac{1}{0.05}\ln(1 - 0.80) = -20\ln(0.20) = -20(-1.6094) = 32.19\text{ min}$$

(b) Single CSTR:
$$\tau_{\text{CSTR}} = \frac{0.80}{0.05(1 - 0.80)} = \frac{0.80}{0.01} = 80.0\text{ min}$$
Notice the CSTR needs roughly $2.5\times$ more residence time because it operates entirely at the low exit concentration $C_A = 0.20\,C_{A0}$.

### Solved Example 2: Proportional Controller Output
A reactor temperature controller has a setpoint $T_{\text{sp}} = 85^\circ\text{C}$, gain $K_c = 2.5\text{ \%/}^\circ\text{C}$, and zero-error bias $p_0 = 40\%$ valve opening. When the measured temperature drops to $T_m = 81^\circ\text{C}$, find the new steam valve opening.

**Solution:**
$$e = T_{\text{sp}} - T_m = 85 - 81 = +4^\circ\text{C}$$
$$p = p_0 + K_c e = 40 + 2.5(4) = 50\%$$
The controller opens the steam valve from $40\%$ to $50\%$ to restore the temperature.

### Practice Questions
1. Explain why placing two CSTRs in series requires less total volume than one large CSTR for a positive-order reaction.
2. Does a catalyst alter the equilibrium conversion of a reversible reaction? Justify briefly using thermodynamics.
3. Draw a labeled feedback control loop for maintaining liquid level in a surge tank using a pump or outlet valve.
4. Why does proportional-only control leave a steady-state **offset**, and which PID term eliminates it?
5. Find the conversion achieved in a PFR with $k = 0.04\text{ min}^{-1}$ and space time $\tau = 25\text{ min}$ for a first-order liquid reaction.

---

## 4. Quick Revision Summary

- For positive-order reactions: $V_{\text{PFR}} < V_{\text{CSTR}}$ at the same conversion and feed rate.
- Arrhenius equation links rate constant exponentially to temperature; catalysts lower $E_a$ without changing $\Delta G^\circ$.
- Feedback control sequence: **Measure → Compare (Error) → Control → Actuate**.
- **Common Exam Pitfalls:**
  - Claiming a catalyst shifts reaction equilibrium—it speeds up both forward and reverse rates equally.
  - Confusing **space time** ($\tau = V/v_0$) with batch clock time when volumetric flow changes in gas-phase reactions.
  - Mixing up **fail-open** and **fail-closed** valve selection (safety dictates whether steam or cooling water should open on air failure).

---

## 5. References & Further Reading

- [Chemistry LibreTexts — Chemical Kinetics & Catalysis](https://chem.libretexts.org)
- [MIT OpenCourseWare — Chemical Reaction Engineering & Process Dynamics](https://ocw.mit.edu)
- [NPTEL — Chemical Reaction Engineering & Process Control](https://nptel.ac.in)
- [National Digital Library of India (NDLI)](https://ndl.iitkgp.ac.in)
