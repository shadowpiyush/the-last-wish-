# Electronic Communication and Instrumentation

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NET-102` — Introduction to Electronics Engineering
> - **Unit:** Unit 5 — Electronic Communication and Instrumentation
> - **Topic:** Modulation need, AM/FM/PM index & bandwidth, superheterodyne overview, transducers/sensors, CRO/DSO & digital multimeter basics
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

**Why Modulation?** Baseband message signals (voice: $300\text{–}3400\text{ Hz}$, audio: up to $20\text{ kHz}$) cannot be radiated efficiently directly because efficient half-wave dipole antennas require length $L \approx \lambda / 2 = c / (2f)$—kilometers long at audio frequencies! **Modulation** impresses the low-frequency message onto a high-frequency carrier $c(t) = A_c \cos(2\pi f_c t)$, shrinking antennas to practical sizes, enabling **frequency-division multiplexing (FDM)** across shared spectrum, and improving noise immunity.

| Scheme | Parameter Varied | Modulation Index | Approximate Bandwidth | Noise Immunity & Use |
| :--- | :--- | :--- | :--- | :--- |
| **AM** | Amplitude $A_c$ | $\mu = A_m / A_c$ ($\le 1$) | $2 f_m$ | Low; medium-wave radio, aviation |
| **FM** | Frequency $f_c$ | $\beta = \Delta f / f_m$ | $2(\Delta f + f_m)$ (Carson's rule) | High (constant envelope); broadcast FM |
| **PM** | Phase $\theta_c$ | $m_p = k_p A_m$ | $2(m_p + 1) f_m$ | High; digital links (PSK/QPSK) |

**Superheterodyne Receiver:** Rather than building tunable high-gain RF filters across the whole band, a **mixer** beats the incoming RF signal $f_s$ against a **local oscillator (LO)** tuned to $f_{LO} = f_s + \text{IF}$, down-converting *every* station to one fixed **intermediate frequency (IF)** (typically $455\text{ kHz}$ for AM, $10.7\text{ MHz}$ for FM). This yields sharp selectivity and uniform gain. Its chief drawback is the **image frequency** ($f_{\text{im}} = f_s + 2\,\text{IF}$), which also mixes down to IF unless blocked by the front-end RF preselector.

**Sensors & Electronic Instruments:**
- **Transducers** convert physical measurands into electrical signals: *active* (self-generating, e.g., thermocouple, piezoelectric crystal) vs *passive* (require excitation, e.g., thermistor, RTD, strain gauge, LDR). **LVDT** measures linear displacement accurately via differential inductive coupling.
- **CRO / DSO (Oscilloscope):** Visualizes voltage versus time. Legacy analog **CROs** steer an electron beam across phosphor using electrostatic plates; modern **DSOs** sample via an ADC into digital memory, enabling capture of single-shot transients, FFT spectra, and automated RMS/frequency measurements.
- **Digital Multimeter (DMM):** Uses an internal precision ADC to measure DC/AC voltage (high-impedance parallel), current (low-impedance shunt in series), resistance (injects known test current), and diode/continuity checks.

```mermaid
flowchart LR
    A["RF Antenna (fs)"] --> B["RF Preselector (Blocks Image)"]
    B --> C["Mixer (+ LO: fLO = fs + IF)"]
    C --> D["Fixed IF Amplifier (455 kHz / 10.7 MHz)"]
    D --> E["AM Envelope / FM Discriminator"]
    E --> F["Audio Amp → Speaker"]
```

---

## 2. Standard Formulas, Derivations & Worked Relations

- **AM Waveform & Power Distribution:**
  $$s_{\text{AM}}(t) = A_c[1 + \mu \cos(\omega_m t)]\cos(\omega_c t)$$
  Expanding into carrier + upper/lower sidebands ($\omega_c \pm \omega_m$):
  $$\text{BW}_{\text{AM}} = 2 f_m, \qquad P_t = P_c\left(1 + \frac{\mu^2}{2}\right), \qquad P_{\text{SB}} = P_{\text{USB}} + P_{\text{LSB}} = \frac{\mu^2}{2} P_c$$
  $$\text{Efficiency } \eta = \frac{P_{\text{SB}}}{P_t} = \frac{\mu^2}{2 + \mu^2} \quad (\text{max } 33.3\% \text{ at } \mu = 1)$$
  (Overmodulation, $\mu > 1$, causes severe envelope distortion.)
- **FM Carson's Rule:**
  $$\beta = \frac{\Delta f}{f_m}, \qquad \text{BW}_{\text{FM}} \approx 2(\Delta f + f_m) = 2(\beta + 1) f_m$$
- **Superheterodyne Image Frequency** (high-side injection, $f_{LO} = f_s + \text{IF}$):
  $$f_{\text{im}} = f_{LO} + \text{IF} = f_s + 2\,\text{IF}$$
- **Antenna Quarter-Wave Monopole Length:** $L = \frac{\lambda}{4} = \frac{c}{4f}$ ($c = 3 \times 10^8\text{ m/s}$).

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — AM Bandwidth, Sideband Power, and Efficiency
A $10\text{ kW}$, $1\text{ MHz}$ carrier is amplitude modulated by a $5\text{ kHz}$ sine wave with modulation index $\mu = 0.6$. Determine (a) sideband frequencies and bandwidth, (b) total transmitted power, (c) power in each sideband, and (d) transmission efficiency.

**Solution:**
1. **(a)** Upper sideband $f_{\text{USB}} = 1000 + 5 = 1005\text{ kHz}$; lower sideband $f_{\text{LSB}} = 1000 - 5 = 995\text{ kHz}$; bandwidth $\text{BW} = 2 f_m = 10\text{ kHz}$.
2. **(b)** Total transmitted power:
   $$P_t = P_c\left(1 + \frac{\mu^2}{2}\right) = 10\left(1 + \frac{0.36}{2}\right) = 10 \times 1.18 = 11.8\text{ kW}$$
3. **(c)** Total sideband power $= 11.8 - 10 = 1.8\text{ kW}$, split equally: $P_{\text{USB}} = P_{\text{LSB}} = 0.9\text{ kW}$ each.
4. **(d)** Efficiency:
   $$\eta = \frac{0.36}{2 + 0.36} = \frac{0.36}{2.36} \approx 15.25\%$$
   (Almost $85\%$ of transmitted power sits in the uninformative carrier!)

### Worked Example 2 — FM Bandwidth and Superheterodyne Image Frequency
**(a)** Compute the modulation index and Carson's-rule bandwidth of a commercial FM broadcast with peak frequency deviation $\Delta f = 75\text{ kHz}$ and maximum modulating frequency $f_m = 15\text{ kHz}$.  
**(b)** An AM superheterodyne receiver ($\text{IF} = 455\text{ kHz}$, high-side LO) is tuned to $f_s = 1000\text{ kHz}$. Find $f_{LO}$ and the image frequency $f_{\text{im}}$.

**Solution:**
1. **(a)** $\beta = \frac{\Delta f}{f_m} = \frac{75}{15} = 5$, and
   $$\text{BW}_{\text{FM}} \approx 2(\Delta f + f_m) = 2(75 + 15) = 180\text{ kHz}$$
   (Notice FM trades wider bandwidth for superior noise immunity.)
2. **(b)** Local oscillator frequency: $f_{LO} = 1000 + 455 = 1455\text{ kHz}$.
   Image frequency:
   $$f_{\text{im}} = f_s + 2\,\text{IF} = 1000 + 2(455) = 1910\text{ kHz}$$

### Practice Questions
1. Calculate the required half-wave dipole antenna length to radiate a $3\text{ kHz}$ voice signal directly versus a $100\text{ MHz}$ FM carrier.
2. Distinguish between **active** and **passive** transducers with two examples each, and explain how an LVDT detects both magnitude and direction of displacement.
3. Explain why a DSO can capture a single-shot voltage glitch that an ordinary analog CRO cannot easily display.
4. A CRO displays a sine wave spanning $4$ vertical divisions (at $2\text{ V/div}$) and $5$ horizontal divisions per cycle (at $1\text{ ms/div}$). Find its peak-to-peak voltage, RMS voltage, and frequency.
5. Why does connecting a DMM in **current** mode directly across a voltage source blow its fuse?

---

## 4. Quick Revision Summary

- Standard AM efficiency never exceeds $33.3\%$ (at $\mu = 1$); suppressing the carrier (DSB-SC / SSB) boosts power efficiency sharply.
- **CRO measurements:** always note probe attenuation (`1×` vs `10×`) before multiplying divisions by `V/div`.
- **Common Exam Pitfalls:**
  - Confusing $\text{BW}_{\text{AM}} = 2 f_m$ with $\text{BW}_{\text{FM}} \approx 2(\Delta f + f_m)$.
  - Adding only **one** IF instead of $2\,\text{IF}$ when calculating the image frequency ($f_{\text{im}} = f_s + 2\,\text{IF}$).
  - Forgetting that **DSO/DMM** voltage probes must connect in *parallel*, while ammeters connect in *series*.
  - Reporting peak-to-peak voltage from a CRO screen when the question asks for RMS ($V_{\text{rms}} = V_{\text{pp}} / (2\sqrt{2})$).

---

## 5. References & Further Reading

- All About Circuits — *Radio Frequency Modulation & Oscilloscopes*: https://www.allaboutcircuits.com/textbook/alternating-current/chpt-12/
- NPTEL — *Principles of Communication Systems*: https://nptel.ac.in/courses/108101176
- NPTEL — *Electrical Measurement & Electronic Instruments*: https://nptel.ac.in/courses/108105153
- Engineering LibreTexts — *Communications & Instrumentation*: https://eng.libretexts.org/Bookshelves/Electrical_Engineering
