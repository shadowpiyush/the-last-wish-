# Welding: Arc Physics, Processes, Gas Flames, Defects, and NDT

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `DME202` — Digital Fabrication Workshop Manufacturing Practices
> - **Unit:** Unit 4 — Welding
> - **Topic:** Arc welding physics, AC vs DC polarity, SMAW/MIG/TIG, oxy-acetylene flames, gas cutting, resistance spot welding, defects & NDT, PPE
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Welding achieves permanent metallurgical bonding via localized heat, pressure, or both. In an electric arc, electrons strike the anode while positive ions hit the cathode, releasing roughly **two-thirds of total heat at the positive terminal**:

- **DCEN (Straight Polarity):** Workpiece positive → deep narrow penetration (thick plates, steel TIG).
- **DCEP (Reverse Polarity):** Electrode positive → shallow penetration, oxide cleaning action (aluminium TIG, basic SMAW rods).
- **AC:** ~50/50 heat split; suppresses **magnetic arc blow** at lower machine cost.

| Process | Shielding | Electrode | Primary Use |
| :--- | :--- | :--- | :--- |
| **SMAW (Stick)** | Flux coating gas/slag | Consumable rod | Outdoor structural steel & repairs |
| **GMAW (MIG/MAG)** | Ar / $\text{CO}_2$ gas | Continuous wire | Fast fabrication, sheet metal |
| **GTAW (TIG)** | Inert Ar / He | Non-consumable W | Clean SS, Al, Ti, precision tubes |
| **Resistance Spot** | Clamping force (no gas) | Water-cooled Cu | Automotive overlapping sheets |

```mermaid
flowchart TD
    A["O2 : C2H2 Ratio"] --> B["1:1 Neutral (~3150 C)<br/>Mild steel, SS, Cu"]
    A --> C["Excess O2 Oxidizing (~3300 C)<br/>Brass (limits Zn fuming)"]
    A --> D["Excess C2H2 Carburizing<br/>High-C steel, hardfacing"]
```

**Gas Cutting** heats steel to ~870 °C and directs pure oxygen to oxidize and expel molten slag ($3\text{Fe}+2\text{O}_2\rightarrow\text{Fe}_3\text{O}_4$). **Defects** include porosity (trapped gas), slag inclusions, undercut (excess current/speed), lack of fusion, and cracks. **NDT methods:** Visual (VT), Dye Penetrant (PT, surface cracks), Magnetic Particle (MT, ferromagnetic metals), Ultrasonic (UT, internal planar flaws), and Radiographic (RT, internal voids). Mandatory **PPE:** shade 10–13 helmet, leather gloves/apron, respirator, steel-toe boots, flash screens.

---

## 2. Standard Formulas, Specifications & Process Walkthrough

**Arc Heat Input per Unit Length:**

$$Q = \eta \frac{V \cdot I}{v}\quad (\text{J/mm})$$

where $\eta \approx 0.65\text{–}0.85$ (SMAW/GMAW), $V$ is voltage, $I$ is current, and $v$ is travel speed (mm/s).

**Resistance Spot Weld Energy:**

$$H = I^2 \cdot R \cdot t\quad (\text{J})$$

where $R$ is total contact + bulk resistance ($\Omega$) and $t$ is weld duration (s).

**Safe Gas Startup:** Check flashback arrestors → confirm oxygen uses right-hand threads and acetylene uses **grooved left-hand nuts** (never exceed **15 psi / 1 bar**) → light acetylene with a spark lighter → balance to neutral flame.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Arc Heat Input
An SMAW pass runs at 24 V, 150 A, and 4 mm/s travel speed with $\eta = 0.80$. Compute net heat input in kJ/mm.

$$Q = 0.80 \times \frac{24 \times 150}{4} = 720\text{ J/mm} = 0.72\text{ kJ/mm}$$

### Worked Example 2 — Resistance Spot Weld Heat
Two 1.2 mm steel sheets receive 8,500 A for 0.18 s across $180\ \mu\Omega$ total resistance. Compute total energy generated.

$$H = (8500)^2 (180 \times 10^{-6})(0.18) \approx 2340.9\text{ J} \approx 2.34\text{ kJ}$$

### Practice Questions
1. Why does **DCEN** penetrate steel deeper than **DCEP**?
2. Contrast MIG and TIG in electrode, shielding gas, and deposition rate.
3. Why cannot magnetic particle testing (MT) inspect aluminium or austenitic SS welds?
4. Name causes and remedies for **porosity** and **undercut** in SMAW.

---

## 4. Quick Revision Summary

- **DCEN** = workpiece + (deep weld); **DCEP** = electrode + (oxide cleaning); **AC** reduces arc blow.
- Acetylene hose threads are **left-hand grooved**; pressure cap **15 psi (1 bar)**.
- **Neutral** = steel; **oxidizing** = brass; **carburizing** = high-carbon steel.
- **Pitfalls:** Leaving travel speed in mm/min instead of mm/s in $Q = \eta VI/v$; assuming oxy-fuel cuts stainless steel cleanly.

---

## 5. References & Further Reading

- NPTEL Joining Technologies: https://nptel.ac.in
- BIS (IS 816 — Metal Arc Welding): https://www.bis.gov.in
- NDLI Welding & NDT: https://ndl.iitkgp.ac.in
- MIT OpenCourseWare: https://ocw.mit.edu
- WorldCat Welding References: https://search.worldcat.org
