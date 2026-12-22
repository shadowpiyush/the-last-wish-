> **Course Metadata**
> - **Program:** B.Tech — Biochemical Engineering (`BC`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NBE-307` — Bioprocess Engg. Lab
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Stoichiometry, Biomass Yield ($Y_{X/S}$), Oxygen Transfer ($k_L a$), Thermal Sterilization ($\nabla$), and Scale-Up
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Process Overview

Bioprocess engineering bridges microbial metabolism and industrial reactor operation through elemental mass balances, gas-liquid mass transfer, sterility assurance, and geometric/hydrodynamic scale-up rules. Laboratory exercises (`NBE-307`) typically pair shake-flask growth kinetics with dynamic $k_L a$ estimation and batch sterilization verification.

```mermaid
flowchart LR
    A["Medium Formulation (C, H, O, N)"] --> B["Thermal Sterilization (Del Factor)"]
    B --> C["Inoculated Bioreactor"]
    C --> D["Growth & Product Stoichiometry (Y_X/S)"]
    C --> E["Aeration & Agitation (k_L a, OTR)"]
    D --> F["Scale-Up Criteria (P/V, v_tip, k_L a)"]
    E --> F
```

| Core Parameter | Physical Meaning | Typical Engineering Range | Lab Measurement Method (`NBE-307`) |
| --- | --- | --- | --- |
| **Biomass Yield ($Y_{X/S}$)** | Biomass formed per substrate consumed | $0.4$–$0.55\text{ g/g}$ (aerobic glucose) | Dry cell weight (DCW) vs. DNS/HPLC assay |
| **Degree of Reduction ($\gamma$)** | Available electrons per g-atom carbon | Glucose $= 4.0$, biomass $\approx 4.2$ | Elemental CHON analysis |
| **Volumetric $k_L a$** | Gas-to-liquid $\text{O}_2$ transfer capacity | $0.01$–$0.15\text{ s}^{-1}$ (stirred tanks) | Dynamic gassing-out or sulfite oxidation |
| **Del Factor ($\nabla$)** | Dimensionless log-reduction sterility duty | $40$–$55$ for industrial batches | Temperature-time profile integration |
| **Power-to-Volume ($P/V$)** | Specific mixing power for scale-up | $1$–$5\text{ kW/m}^3$ (aerobic fermenter) | Torque meter / impeller power correlation |

---

## 2. Key Equations & Theoretical Foundations

The **macroscopic aerobic growth stoichiometry** balances carbon, hydrogen, oxygen, and nitrogen:

$$\text{CH}_w\text{O}_x + a\text{O}_2 + b\text{NH}_3 \longrightarrow c\text{CH}_\alpha\text{O}_\beta\text{N}_\delta + d\text{CO}_2 + e\text{H}_2\text{O}$$

With **Pirt's maintenance model**, observed substrate uptake splits between growth and cellular maintenance ($m_s$):

$$-r_s = \frac{\mu X}{Y_{X/S}^{\text{max}}} + m_s X \implies \frac{1}{Y_{X/S}} = \frac{1}{Y_{X/S}^{\text{max}}} + \frac{m_s}{\mu}$$

Oxygen supply matches demand at steady state when **Oxygen Transfer Rate (OTR)** equals **Oxygen Uptake Rate (OUR)**:

$$\text{OTR} = k_L a\,(C^* - C_L) \ge \text{OUR} = q_{\text{O}_2} X$$

For **batch thermal sterilization** governed by first-order spore death $dN/dt = -k_d N$ with Arrhenius rate $k_d(T) = A e^{-E_a/RT}$, the total **design Del factor ($\nabla$)** sums heating, holding, and cooling stages:

$$\nabla_{\text{total}} = \ln\!\left(\frac{N_0}{N_f}\right) = \int_0^t k_d(T)\,dt = \nabla_{\text{heat}} + \nabla_{\text{hold}} + \nabla_{\text{cool}}$$

For **turbulent impeller scale-up** ($N_P = P/(\rho N^3 D_i^5)$ constant), maintaining constant $P/V$ across geometric similarity implies $N \propto D_i^{-2/3}$, whereas constant impeller tip speed ($v_{\text{tip}} = \pi N D_i$) implies $N \propto D_i^{-1}$ (causing $P/V$ to fall as $D_i^{-1}$).

---

## 3. Original Worked Examples & Practice Numericals

### Example 1: Substrate Sizing from Biomass Yield
**Problem:** A $200\text{ L}$ batch fermenter starts at $X_0 = 0.5\text{ g/L}$ and must reach $X_f = 45.5\text{ g/L}$ using glucose ($Y_{X/S} = 0.45\text{ g biomass/g glucose}$). Calculate the total mass of glucose required and its initial concentration.

**Solution:**
1. Biomass produced per liter: $\Delta X = 45.5 - 0.5 = 45.0\text{ g/L}$.
2. Total biomass formed: $45.0\text{ g/L} \times 200\text{ L} = 9000\text{ g} = 9.0\text{ kg}$.
3. Glucose required:
   $$m_S = \frac{9.0\text{ kg}}{0.45} = 20.0\text{ kg} \implies S_0 = \frac{20{,}000\text{ g}}{200\text{ L}} = 100\text{ g/L}$$

### Example 2: Batch Sterilization Del Factor & Holding Time
**Problem:** A $10\text{ m}^3$ medium batch initially carries $10^{10}$ spores/mL. To limit failure probability to $N_f = 10^{-3}$ spores per batch, calculate $\nabla_{\text{total}}$ and the required holding time at $121^\circ\text{C}$ ($k_d = 1.5\text{ min}^{-1}$), neglecting heat-up/cool-down contributions for a conservative estimate.

**Solution:**
1. Total initial spores: $N_0 = (10^{10}\text{ spores/mL}) \times (10\text{ m}^3 \times 10^6\text{ mL/m}^3) = 10^{17}$ spores.
2. Del factor:
   $$\nabla_{\text{total}} = \ln\!\left(\frac{10^{17}}{10^{-3}}\right) = \ln(10^{20}) = 20 \times 2.3026 = 46.05$$
3. Conservative holding time:
   $$t_{\text{hold}} = \frac{\nabla_{\text{total}}}{k_d} = \frac{46.05}{1.5\text{ min}^{-1}} = 30.7\text{ min}$$

---

## 4. Quick Revision Summary — Exam Pitfalls & Practice Problems

**Common Exam Pitfalls:**
- **Forgetting batch volume in $N_0$:** Always multiply spore *concentration* by total batch volume before computing $\ln(N_0/N_f)$—larger fermenters need longer sterilization times.
- **Confusing $Y_{X/S}$ with $Y_{X/S}^{\text{max}}$:** Observed yield drops at low $\mu$ because maintenance $m_s/\mu$ becomes significant.
- **Simultaneous scale-up myth:** Geometric similarity cannot hold constant $P/V$, $v_{\text{tip}}$, mixing time, and $\text{Re}$ all at once—select the dominant rate-limiting criterion.

**Practice Problems:**
1. A continuous chemostat operates at $D = 0.25\text{ h}^{-1}$ with $Y_{X/S}^{\text{max}} = 0.50\text{ g/g}$ and $m_s = 0.04\text{ g/(g}\cdot\text{h)}$. Find the observed yield $Y_{X/S}$.
2. During dynamic gassing-out, dissolved oxygen rises from $20\%$ to $70\%$ of saturation in $30\text{ s}$ with negligible cell respiration. Estimate $k_L a$ ($\text{s}^{-1}$).
3. If an impeller is scaled up $5\times$ in diameter at constant $P/V$, by what factor does rotational speed $N$ change and how does tip speed $v_{\text{tip}}$ shift?
4. Compare **continuous HTST sterilization** vs. **batch sterilization** in terms of nutrient degradation ($E_a$ of vitamins vs. bacterial spores).

---

## 5. References & Further Reading
- [MIT OpenCourseWare — Biochemical Engineering](https://ocw.mit.edu)
- [NPTEL — Bioprocess Engineering & Stoichiometry](https://nptel.ac.in)
- [Engineering LibreTexts — Bioreactors & Mass Transfer](https://eng.libretexts.org)
- [Biology LibreTexts — Microbial Growth & Energetics](https://bio.libretexts.org)
