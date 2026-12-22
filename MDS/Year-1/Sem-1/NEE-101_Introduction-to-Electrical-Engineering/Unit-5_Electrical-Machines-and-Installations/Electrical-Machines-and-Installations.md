# Electrical Machines and Installations

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `NEE-101` — Introduction to Electrical Engineering
> - **Unit:** Unit 5 — Electrical Machines and Installations
> - **Topic:** DC motor/generator basics, 3-phase induction motor slip/torque, synchronous generator overview, MCB/MCCB/ELCB/RCCB, earthing, wiring & energy billing calculations
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Electromechanical energy converters exploit the same magnetic-field interaction in both directions: **generators** convert mechanical torque into electrical power ($e = Blv$), while **motors** convert electrical current into shaft torque ($F = BIl$).

- **DC Machines:** Feature stationary field poles and a rotating **armature** connected through a segmented **commutator** and carbon brushes that mechanically rectify induced AC into DC. In a DC **motor**, armature rotation induces a **back EMF ($E_b$)** opposing the supply voltage, making the motor self-regulating under load. Excitation modes include *shunt* (constant speed), *series* (high starting torque—never start unloaded!), and *compound*.
- **3-Phase Induction Motor (IM):** The rugged workhorse of industry. Balanced 3-phase stator currents establish a **rotating magnetic field (RMF)** turning at synchronous speed $N_s$. This RMF cuts stationary squirrel-cage or wound-rotor bars, inducing rotor currents and torque in the direction of the RMF. A rotor can never sustain $N = N_s$ because zero relative cutting velocity produces zero induced rotor current and zero torque; the fractional lag is **slip ($s$)**.
- **Synchronous Generator (Alternator):** A DC-excited rotor turns at exact synchronous speed $N_s$ inside a stationary 3-phase armature winding (stationary armature simplifies high-voltage insulation and removes heavy slip rings). Used in thermal, hydro, and nuclear power stations.

**Low-Voltage Protection, Earthing & Wiring:** Domestic and campus installations isolate faults quickly and prevent shock using coordinated switchgear and a low-impedance earth path:

| Device | Full Name | Protection Provided | Reset / Typical Use |
| :--- | :--- | :--- | :--- |
| **MCB** | Miniature Circuit Breaker | Overload (bimetallic strip) + short circuit (magnetic coil) | Reusable; final circuits up to $100\text{ A}$ |
| **MCCB** | Moulded Case Circuit Breaker | High-current overload & short circuit (adjustable trip) | Industrial feeders, up to $1000+\text{ A}$ |
| **RCCB** | Residual Current Circuit Breaker | Earth-leakage shock ($I_L \neq I_N$, e.g. $30\text{ mA}$ threshold) | Needs series MCB for overload protection |
| **ELCB** | Earth Leakage Circuit Breaker | Legacy voltage-operated earth-fault detector | Largely replaced by current-operated RCCB/RCBO |

**Earthing** (plate or pipe earthing using charcoal and salt layers to retain soil moisture) clamps exposed metal enclosures near earth potential, directing fault currents safely back to the source neutral to trip protection before a lethal touch voltage persists.

```mermaid
flowchart LR
    A["3-Phase Supply (f, P poles)"] --> B["MCB / MCCB + RCCB Panel"]
    B --> C["Distribution Wiring (L, N, E)"]
    C --> D["Machines: DC / IM / Appliances"]
    D --> E["Earth Fault Path"]
    E --> F["Pipe / Plate Earthing Pit"]
```

---

## 2. Standard Formulas, Derivations & Worked Relations

- **DC Machine EMF & Back EMF:**
  $$E = \frac{\Phi Z N}{60} \cdot \frac{P}{A}$$
  ($A = P$ for lap winding, high current; $A = 2$ for wave winding, high voltage.)
  For a DC motor: $V = E_b + I_a R_a$ and developed mechanical power $P_m = E_b I_a$.
- **DC Motor Speed & Torque Proportionality:**
  $$N \propto \frac{E_b}{\Phi}, \qquad T \propto \Phi I_a$$
- **3-Phase Induction Motor Slip & Rotor Frequency:**
  $$N_s = \frac{120 f}{P}\;\text{rpm}, \qquad s = \frac{N_s - N}{N_s}, \qquad N = N_s (1 - s), \qquad f_r = s f$$
  Running rotor reactance: $X_{2r} = s X_2$, and approximate torque relation:
  $$T \propto \frac{s E_2^2 R_2}{R_2^2 + (s X_2)^2}$$
  Maximum (pull-out) torque occurs when $s_m = R_2 / X_2$.
- **Energy Billing:**
  $$\text{Energy (kWh)} = \frac{\text{Power (W)} \times \text{Hours}}{1000}, \qquad \text{Bill} = \text{Total kWh} \times \text{Unit Rate} + \text{Fixed Charges}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — 3-Phase Induction Motor Slip and Rotor Frequency
A $4$-pole, $50\text{ Hz}$, three-phase induction motor runs at $1440\text{ rpm}$ at full load. Its standstill rotor resistance and reactance per phase are $0.2\,\Omega$ and $1.0\,\Omega$. Calculate synchronous speed, slip, rotor current frequency, and running rotor reactance.

**Solution:**
1. Synchronous speed:
   $$N_s = \frac{120 f}{P} = \frac{120 \times 50}{4} = 1500\text{ rpm}$$
2. Full-load slip:
   $$s = \frac{1500 - 1440}{1500} = \frac{60}{1500} = 0.04 \;\text{(or } 4\%\text{)}$$
3. Rotor current frequency:
   $$f_r = s f = 0.04 \times 50 = 2\text{ Hz}$$
4. Running rotor reactance per phase:
   $$X_{2r} = s X_2 = 0.04 \times 1.0 = 0.04\,\Omega$$
   (Note that $R_2 = 0.2\,\Omega$ stays unchanged.)

### Worked Example 2 — Monthly Domestic Energy Bill Calculation
A small apartment operates 4 LED lamps ($15\text{ W}$ each) for $6\text{ h/day}$, 2 ceiling fans ($75\text{ W}$ each) for $10\text{ h/day}$, and 1 refrigerator (average running power $200\text{ W}$) for $24\text{ h/day}$. Compute the 30-day energy consumption and bill at ₹6.50 per kWh (1 unit).

**Solution:**
1. Daily energy per load group:
   - LEDs: $4 \times 15 \times 6 = 360\text{ Wh/day}$
   - Ceiling fans: $2 \times 75 \times 10 = 1500\text{ Wh/day}$
   - Refrigerator: $1 \times 200 \times 24 = 4800\text{ Wh/day}$
2. Total daily energy: $360 + 1500 + 4800 = 6660\text{ Wh} = 6.66\text{ kWh/day}$.
3. 30-day consumption: $6.66 \times 30 = 199.8\text{ kWh}$ (units).
4. Monthly energy bill: $199.8 \times 6.50 = ₹1298.70$.

### Practice Questions
1. A $220\text{ V}$ DC shunt motor has $R_a = 0.5\,\Omega$ and draws $20\text{ A}$ of armature current at full load. Calculate back EMF $E_b$ and gross mechanical power developed.
2. Explain physically why a DC **series** motor develops dangerously high speed if started without mechanical load.
3. For the induction motor in Worked Example 1, find the slip and speed at which maximum torque occurs.
4. Why does a $30\text{ mA}$ RCCB not protect a person against a **phase-to-neutral** shock, and why must it be paired with an MCB?
5. List the differences between a **salient-pole** rotor (hydro plants) and a **cylindrical** rotor (thermal turbo-alternators) in synchronous generators.

---

## 4. Quick Revision Summary

- Synchronous speed in $50\text{ Hz}$ systems: $2\text{-pole} = 3000\text{ rpm}$, $4\text{-pole} = 1500\text{ rpm}$, $6\text{-pole} = 1000\text{ rpm}$, $8\text{-pole} = 750\text{ rpm}$.
- Swapping any **two** phase leads reverses a 3-phase induction motor's direction of rotation.
- **Common Exam Pitfalls:**
  - Confusing $E = V + I_a R_a$ (DC generator) with $E_b = V - I_a R_a$ (DC motor).
  - Forgetting that rotor frequency $f_r = s f$ is very low ($1\text{–}3\text{ Hz}$) during normal running, not $50\text{ Hz}$.
  - Thinking an RCCB trips on overcurrent/short circuit—it detects only differential earth-leakage current.
  - Adding kW and kWh together or forgetting to divide watt-hours by $1000$ in billing problems.

---

## 5. References & Further Reading

- NPTEL — *Electrical Machines II (Induction & Synchronous Machines)*: https://nptel.ac.in/courses/108105155
- All About Circuits — *AC Induction Motors & Electrical Safety*: https://www.allaboutcircuits.com/textbook/alternating-current/chpt-13/three-phase-induction-motors/
- Engineering LibreTexts — *Electric Motors and Generators*: https://eng.libretexts.org/Bookshelves/Electrical_Engineering
- MIT OpenCourseWare — *Introduction to Electric Power Systems (6.061)*: https://ocw.mit.edu/courses/6-061-introduction-to-electric-power-systems-spring-2011/
