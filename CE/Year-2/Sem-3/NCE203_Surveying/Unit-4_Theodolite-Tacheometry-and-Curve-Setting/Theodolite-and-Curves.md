# Unit 4: Theodolite, Tacheometry and Curve Setting

> **Course Metadata**
> - **Program:** B.Tech — Civil Engineering (`CE`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NCE203` — Surveying
> - **Unit:** Unit 4 — Theodolite Tacheometry and Curve Setting
> - **Topic:** Transit theodolite, Bowditch rule, stadia formula, simple circular & transition curves
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A **transit theodolite** measures both horizontal and vertical angles accurately via a telescope capable of rotating $180^\circ$ in the vertical plane (**transiting**). **Tacheometry** replaces chaining across rough terrain with optical stadia intercepts, while **horizontal curves** smoothly connect intersecting road or rail tangents.

```mermaid
flowchart TD
    A["Theodolite Engineering Applications"] --> B["Traverse Adjustment"]
    A --> C["Stadia Tacheometry"]
    A --> D["Horizontal Curve Setting"]
    B --> B1["Bowditch (Compass) Rule — equal angle & distance precision"]
    B --> B2["Transit Rule — angles more precise than lengths"]
    C --> C1["Staff vertical (fixed-hair) -> D, V from s & theta"]
    D --> D1["Simple Circular (constant R) — Rankine tangential angles"]
    D --> D2["Transition Curve (spiral/cubic parabola) — gradual superelevation"]
```

### Key Adjustments & Curve Selection

| Method / Feature | Principle / Assumption | Best Application |
| :--- | :--- | :--- |
| **Repetition Method** | Accumulate an angle $n$ times on horizontal circle (Face Left & Face Right) | High precision for a single horizontal angle |
| **Reiteration Method** | Measure consecutive angles around horizon closing to $360^\circ$ | Multiple radiating lines from one station |
| **Bowditch Rule** | $\text{Correction} \propto \text{side length } l_i / P$ | Compass & general theodolite traverses |
| **Transit Rule** | $\text{Correction} \propto |\Delta L_i|$ or $|\Delta D_i|$ | Precise theodolite angles, rougher taping |
| **Transition Curve** | Curvature increases linearly from $0$ (tangent) to $1/R$ (circular arc) | Eliminates sudden centrifugal jerk & introduces cant gradually |

**Fundamental Theodolite Relations (Permanent Adjustments):** Plate bubble axis $\perp$ vertical axis; line of collimation $\perp$ horizontal (trunnion) axis; trunnion axis $\perp$ vertical axis; altitude bubble axis $\parallel$ line of collimation.

---

## 2. Standard Formulas & Governing Relations

### Traverse Coordinates, Closing Error & Bowditch Rule

$$\text{Latitude } L_i = l_i \cos\theta_i \qquad \text{Departure } D_i = l_i \sin\theta_i$$

$$e = \sqrt{(\sum L)^2 + (\sum D)^2} \qquad \text{Relative Precision} = \frac{1}{P / e}$$

$$\text{Bowditch Corrections: } c_{L,i} = -\left(\sum L\right)\frac{l_i}{P} \qquad c_{D,i} = -\left(\sum D\right)\frac{l_i}{P}$$

### Stadia Tacheometry (Staff Held Vertical)

$$D = K s \cos^2\theta + C \cos\theta \qquad V = K s \frac{\sin 2\theta}{2} + C \sin\theta$$

where $K = f/i$ (multiplying constant, typically $100$), $C = f + d$ (additive constant, $0$ for anallactic lens), $s$ is stadia intercept, and $\theta$ is vertical angle.

### Simple Circular Curve Elements (Radius $R$, Deflection Angle $\Delta$)

$$T = R \tan\frac{\Delta}{2} \qquad L_c = \frac{\pi R \Delta}{180^\circ} \qquad C_L = 2R\sin\frac{\Delta}{2}$$

$$E = R\left(\sec\frac{\Delta}{2} - 1\right) \qquad M = R\left(1 - \cos\frac{\Delta}{2}\right)$$

**Rankine's Deflection Angle (for chord $c$):** $\delta = \dfrac{1718.9\,c}{R}$ minutes.

**Transition Curve Length (IRC / comfort):** $L_s = \dfrac{v^3}{\alpha R}$ (where $\alpha$ is rate of change of centrifugal acceleration, $0.5$–$0.8\text{ m/s}^3$), and **shift** $S = \dfrac{L_s^2}{24R}$.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: Inclined Stadia Tacheometry
A tacheometer ($K = 100,\ C = 0$) set at station $P$ ($\text{RL} = 150.00\text{ m}$, $\text{HI} = 1.48\text{ m}$) sights a vertical staff at $Q$ with an elevation angle $\theta = +12^\circ 00'$. The stadia intercept is $1.60\text{ m}$ and the central crosshair reads $1.85\text{ m}$. Find horizontal distance $PQ$ and the RL of $Q$.

**Solution:**
1. Trigonometric values: $\cos^2 12^\circ = 0.95677$, $\sin 24^\circ = 0.40674$.
2. Horizontal distance:
   $$D = 100 \times 1.60 \times 0.95677 = \mathbf{153.08\text{ m}}$$
3. Vertical rise from instrument axis to central crosshair:
   $$V = 100 \times 1.60 \times \frac{0.40674}{2} = \mathbf{32.54\text{ m}}$$
4. RL of station $Q$:
   $$\text{RL}_Q = \text{RL}_P + \text{HI} + V - r = 150.00 + 1.48 + 32.54 - 1.85 = \mathbf{182.17\text{ m}}$$

### Worked Example 2: Simple Circular Curve Geometry
Two tangents intersect at chainage $1250.00\text{ m}$ with a deflection angle $\Delta = 40^\circ$. Design a simple circular curve of radius $R = 300\text{ m}$, giving $T$, $L_c$, long chord $C_L$, external distance $E$, mid-ordinate $M$, and chainages of PC and PT.

**Solution:**
1. $\Delta/2 = 20^\circ$: $\tan 20^\circ = 0.36397$, $\sin 20^\circ = 0.34202$, $\cos 20^\circ = 0.93969$.
2. $T = 300 \times 0.36397 = \mathbf{109.19\text{ m}}$.
3. $L_c = \pi \times 300 \times 40 / 180 = \mathbf{209.44\text{ m}}$.
4. $C_L = 600 \times 0.34202 = \mathbf{205.21\text{ m}}$.
5. $E = 300(1/0.93969 - 1) = \mathbf{19.25\text{ m}}$; $M = 300(1 - 0.93969) = \mathbf{18.09\text{ m}}$.
6. Chainages:
   - $\text{PC} = 1250.00 - 109.19 = \mathbf{1140.81\text{ m}}$
   - $\text{PT} = 1140.81 + 209.44 = \mathbf{1350.25\text{ m}}$

### Practice Questions
1. Explain how observing both **Face Left** and **Face Right** eliminates collimation, trunnion tilt, and index errors.
2. Differentiate between **fixed-hair** and **movable-hair (subtense)** tacheometry systems.
3. Why is the chainage of PT **never** calculated as $\text{PI} + T$?
4. Sketch a **compound curve** and a **reverse curve**, stating why reverse curves require a straight tangent between opposite bends on high-speed railways.

---

## 4. Quick Revision Summary

- **Anallactic lens advantage:** Eliminates the additive constant ($C = 0$) in external-focusing telescopes; most modern internal-focusing telescopes have $C \approx 0$.
- **Curve mnemonic:** *PC* uses $\text{PI} - T$; *PT* uses $\text{PC} + L_c$ (along the arc, not the tangent!).
- **Vertical angle check:** Remember $V$ uses **$\frac{1}{2}\sin 2\theta$** (equivalent to $\sin\theta\cos\theta$), NOT $\sin\theta$.
- **Common Exam Pitfalls:**
  - Forgetting to convert $\Delta$ to **radians** when writing $L_c = R\Delta$.
  - Applying Bowditch correction with the *same* sign as $\sum L$ or $\sum D$ instead of the **opposite** sign.
  - Using $\text{HI} + V + r$ instead of $\text{HI} + V - r$ (central crosshair reading $r$ is always subtracted for vertical sights).

---

## 5. References & Further Reading

- [NPTEL Civil Engineering Courses](https://nptel.ac.in) — Theodolite Traversing, Tacheometry, and Highway Curves.
- [MIT OpenCourseWare](https://ocw.mit.edu) — Geometric highway design and horizontal alignment.
- [Bureau of Indian Standards (BIS)](https://www.bis.gov.in) — IS 2976 (Transit Theodolite) and IRC curve standards referenced in public codes.
- [National Digital Library of India](https://ndl.iitkgp.ac.in) — Surveying notes on curve setting and Bowditch adjustments.
